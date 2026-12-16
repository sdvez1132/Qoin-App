import AsyncStorage from "@react-native-async-storage/async-storage";
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { CHILD_COLORS, getLesson, getPrefilledChore, type Lesson } from "@/constants/data";
import {
  notifyAllowanceDeposited,
  notifyCashPayment,
  notifyChoreApproved,
  notifyChoreRejected,
  notifyChoreSubmitted,
} from "@/lib/notifications";
import { getStoredPin, resetLockout, storePin } from "@/lib/securePin";

const STORAGE_KEY = "qoinwealth.state.v1";

export const MAX_LEVEL = 5;
export const LESSONS_PER_LEVEL = 3;

export type AssignmentType = "lesson" | "chore";
export type AssignmentStatus = "assigned" | "submitted" | "completed";
export type Mode = "parent" | "kid";
export type WishlistGoalStatus = "saving" | "ready" | "purchased";

export interface WishlistGoal {
  id: string;
  childId: string;
  title: string;
  priceCents: number;
  status: WishlistGoalStatus;
  createdAt: number;
  purchasedAt?: number;
}

export type AllowanceCadence = "weekly" | "monthly";

export interface Child {
  id: string;
  name: string;
  color: string;
  age?: number;
  balanceCents: number;
  level: number;
  levelProgress: number;
  allowanceCents?: number;
  allowanceCadence?: AllowanceCadence;
  lastAllowanceAt?: number;
}

export interface ParentInfo {
  name: string;
  pin: string;
}

export interface CustomChore {
  id: string;
  title: string;
  iconName: string;
  suggestedRewardCents: number;
}

export type RecurringCadence = "none" | "daily" | "weekly";

export interface Assignment {
  id: string;
  type: AssignmentType;
  refId: string;
  refSource: "library" | "custom";
  childId: string;
  status: AssignmentStatus;
  rewardCents: number;
  photoUri?: string;
  quizScore?: number;
  createdAt: number;
  submittedAt?: number;
  completedAt?: number;
  recurringCadence?: RecurringCadence;
  isCashPayment?: boolean;
}

interface AppState {
  setupComplete: boolean;
  parent: ParentInfo | null;
  children: Child[];
  customChores: CustomChore[];
  aiLessons: Lesson[];
  assignments: Assignment[];
  wishlistGoals: WishlistGoal[];
  mode: Mode;
  currentChildId: string | null;
  reminderEnabled: boolean;
  reminderHour: number;
  reminderMinute: number;
}

const DEFAULT_STATE: AppState = {
  setupComplete: false,
  parent: null,
  children: [],
  customChores: [],
  aiLessons: [],
  assignments: [],
  wishlistGoals: [],
  mode: "parent",
  currentChildId: null,
  reminderEnabled: false,
  reminderHour: 16,
  reminderMinute: 0,
};

function makeId(prefix: string): string {
  return (
    prefix +
    "-" +
    Date.now().toString(36) +
    Math.random().toString(36).slice(2, 8)
  );
}

interface AppContextValue extends AppState {
  ready: boolean;
  completeSetup: (parentName: string, pin: string) => Promise<void>;
  resetAll: () => Promise<void>;
  setMode: (mode: Mode) => void;
  setCurrentChildId: (id: string | null) => void;
  switchToKid: (childId: string) => void;
  switchToParent: (pin: string) => Promise<boolean>;
  changePin: (newPin: string) => Promise<void>;
  addChild: (name: string, color: string, age?: number) => Child;
  removeChild: (id: string) => void;
  addCustomChore: (title: string, rewardCents: number, iconName?: string) => CustomChore;
  removeCustomChore: (id: string) => void;
  addAiLesson: (lesson: Omit<Lesson, "id">) => Lesson;
  removeAiLesson: (id: string) => void;
  libraryLessons: Lesson[];
  setLibraryLessons: (lessons: Lesson[]) => void;
  findLesson: (id: string) => Lesson | undefined;
  setReminder: (enabled: boolean, hour: number, minute: number) => void;
  assignLesson: (
    lessonId: string,
    childId: string,
    rewardCentsOverride?: number,
  ) => void;
  assignChore: (
    refId: string,
    refSource: "library" | "custom",
    childId: string,
    rewardCents: number,
    recurringCadence?: RecurringCadence,
  ) => void;
  setAllowance: (
    childId: string,
    cents: number,
    cadence: AllowanceCadence,
  ) => void;
  clearAllowance: (childId: string) => void;
  markPaidInCash: (childId: string, amountCents: number) => void;
  removeAssignment: (id: string) => void;
  updateAssignmentReward: (assignmentId: string, rewardCents: number) => void;
  completeLesson: (assignmentId: string, score: number) => void;
  submitChorePhoto: (assignmentId: string, photoUri: string) => void;
  approveChore: (assignmentId: string) => void;
  rejectChore: (assignmentId: string) => void;
  acceptInvite: (name: string, color: string) => Child;
  getAssignmentsForChild: (childId: string) => Assignment[];
  getActiveLessonForChild: (childId: string, lessonId: string) => Assignment | undefined;
  getActiveChoreAssignment: (childId: string, refId: string) => Assignment | undefined;
  getChild: (id: string) => Child | undefined;
  getWishlistGoal: (childId: string) => WishlistGoal | undefined;
  setWishlistGoal: (childId: string, title: string, priceCents: number) => void;
  purchaseWishlistGoal: (childId: string) => void;
  clearWishlistGoal: (childId: string) => void;
  totalEarnedAllChildren: number;
  pendingApprovalsCount: number;
  readyGoalsCount: number;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(DEFAULT_STATE);
  const [ready, setReady] = useState(false);
  const [libraryLessons, setLibraryLessonsState] = useState<Lesson[]>([]);
  const libraryLessonsRef = useRef<Lesson[]>([]);

  const setLibraryLessons = useCallback((lessons: Lesson[]) => {
    libraryLessonsRef.current = lessons;
    setLibraryLessonsState(lessons);
  }, []);

  useEffect(() => {
    (async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as AppState;
          const merged: AppState = { ...DEFAULT_STATE, ...parsed };
          merged.children = merged.children.map((c) => ({
            ...c,
            level: typeof c.level === "number" ? c.level : 1,
            levelProgress:
              typeof c.levelProgress === "number" ? c.levelProgress : 0,
          }));
          setState(merged);
        }
      } catch {
        // ignore
      } finally {
        setReady(true);
      }
    })();
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(state)).catch(() => {});
  }, [state, ready]);

  useEffect(() => {
    if (!ready) return;
    const WEEK_MS = 7 * 24 * 60 * 60 * 1000;
    const MONTH_MS = 30 * 24 * 60 * 60 * 1000;
    const now = Date.now();
    setState((s) => {
      let changed = false;
      const newChildren = s.children.map((c) => {
        if (!c.allowanceCents || !c.allowanceCadence) return c;
        const period = c.allowanceCadence === "weekly" ? WEEK_MS : MONTH_MS;
        const last = c.lastAllowanceAt ?? 0;
        if (now - last < period) return c;
        changed = true;
        notifyAllowanceDeposited(c.name, c.allowanceCents);
        return {
          ...c,
          balanceCents: c.balanceCents + c.allowanceCents,
          lastAllowanceAt: now,
        };
      });
      if (!changed) return s;
      return { ...s, children: newChildren };
    });
  // Only run once after ready
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ready]);

  const completeSetup = useCallback(async (parentName: string, pin: string) => {
    await storePin(pin);
    setState((s) => ({
      ...s,
      setupComplete: true,
      parent: { name: parentName.trim() || "Parent", pin },
      mode: "parent",
    }));
  }, []);

  const resetAll = useCallback(async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch {}
    setState(DEFAULT_STATE);
  }, []);

  const setMode = useCallback((mode: Mode) => {
    setState((s) => ({ ...s, mode }));
  }, []);

  const setCurrentChildId = useCallback((id: string | null) => {
    setState((s) => ({ ...s, currentChildId: id }));
  }, []);

  const switchToKid = useCallback((childId: string) => {
    setState((s) => ({ ...s, mode: "kid", currentChildId: childId }));
  }, []);

  const changePin = useCallback(async (newPin: string): Promise<void> => {
    await storePin(newPin);
    setState((s) => ({
      ...s,
      parent: s.parent ? { ...s.parent, pin: newPin } : s.parent,
    }));
  }, []);

  const switchToParent = useCallback(
    async (pin: string): Promise<boolean> => {
      if (!state.parent) return false;
      const securePin = await getStoredPin();
      const correct = securePin !== null ? securePin === pin : state.parent.pin === pin;
      if (correct) {
        await resetLockout();
        setState((s) => ({ ...s, mode: "parent", currentChildId: null }));
        return true;
      }
      return false;
    },
    [state.parent],
  );

  const addChild = useCallback((name: string, color: string, age?: number) => {
    const child: Child = {
      id: makeId("ch"),
      name: name.trim(),
      color,
      age,
      balanceCents: 0,
      level: 1,
      levelProgress: 0,
    };
    setState((s) => ({ ...s, children: [...s.children, child] }));
    return child;
  }, []);

  const removeChild = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      children: s.children.filter((c) => c.id !== id),
      assignments: s.assignments.filter((a) => a.childId !== id),
      wishlistGoals: s.wishlistGoals.filter((g) => g.childId !== id),
      currentChildId: s.currentChildId === id ? null : s.currentChildId,
    }));
  }, []);

  const addCustomChore = useCallback(
    (title: string, rewardCents: number, iconName: string = "star") => {
      const chore: CustomChore = {
        id: makeId("cc"),
        title: title.trim(),
        iconName,
        suggestedRewardCents: rewardCents,
      };
      setState((s) => ({ ...s, customChores: [...s.customChores, chore] }));
      return chore;
    },
    [],
  );

  const removeCustomChore = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      customChores: s.customChores.filter((c) => c.id !== id),
      assignments: s.assignments.filter(
        (a) => !(a.type === "chore" && a.refSource === "custom" && a.refId === id),
      ),
    }));
  }, []);

  const addAiLesson = useCallback((lesson: Omit<Lesson, "id">) => {
    const created: Lesson = { ...lesson, id: makeId("ai") };
    setState((s) => ({ ...s, aiLessons: [created, ...s.aiLessons] }));
    return created;
  }, []);

  const removeAiLesson = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      aiLessons: s.aiLessons.filter((l) => l.id !== id),
      assignments: s.assignments.filter(
        (a) => !(a.type === "lesson" && a.refId === id),
      ),
    }));
  }, []);

  const findLesson = useCallback(
    (id: string): Lesson | undefined =>
      getLesson(id) ??
      state.aiLessons.find((l) => l.id === id) ??
      libraryLessons.find((l) => l.id === id),
    [state.aiLessons, libraryLessons],
  );

  const setReminder = useCallback(
    (enabled: boolean, hour: number, minute: number) => {
      setState((s) => ({ ...s, reminderEnabled: enabled, reminderHour: hour, reminderMinute: minute }));
    },
    [],
  );

  const assignLesson = useCallback(
    (lessonId: string, childId: string, rewardCentsOverride?: number) => {
      setState((s) => {
        const lesson =
          getLesson(lessonId) ??
          s.aiLessons.find((l) => l.id === lessonId) ??
          libraryLessonsRef.current.find((l) => l.id === lessonId);
        if (!lesson) return s;
        const exists = s.assignments.some(
          (a) =>
            a.type === "lesson" &&
            a.refId === lessonId &&
            a.childId === childId &&
            a.status !== "completed",
        );
        if (exists) return s;
        const refSource: "library" | "custom" =
          getLesson(lessonId) ||
          libraryLessonsRef.current.some((l) => l.id === lessonId)
            ? "library"
            : "custom";
        const a: Assignment = {
          id: makeId("a"),
          type: "lesson",
          refId: lessonId,
          refSource,
          childId,
          status: "assigned",
          rewardCents:
            rewardCentsOverride !== undefined
              ? Math.max(0, Math.round(rewardCentsOverride))
              : lesson.rewardCents,
          createdAt: Date.now(),
        };
        return { ...s, assignments: [...s.assignments, a] };
      });
    },
    [],
  );

  const updateAssignmentReward = useCallback(
    (assignmentId: string, rewardCents: number) => {
      setState((s) => ({
        ...s,
        assignments: s.assignments.map((a) =>
          a.id === assignmentId && a.status !== "completed"
            ? { ...a, rewardCents: Math.max(0, Math.round(rewardCents)) }
            : a,
        ),
      }));
    },
    [],
  );

  const acceptInvite = useCallback((name: string, color: string) => {
    const trimmed = name.trim();
    let resolved: Child = {
      id: makeId("ch"),
      name: trimmed,
      color,
      balanceCents: 0,
      level: 1,
      levelProgress: 0,
    };
    setState((s) => {
      const existing = s.children.find(
        (c) => c.name.toLowerCase() === trimmed.toLowerCase(),
      );
      if (existing) {
        resolved = existing;
        return {
          ...s,
          setupComplete: true,
          mode: "kid",
          currentChildId: existing.id,
        };
      }
      return {
        ...s,
        setupComplete: true,
        children: [...s.children, resolved],
        mode: "kid",
        currentChildId: resolved.id,
      };
    });
    return resolved;
  }, []);

  const assignChore = useCallback(
    (
      refId: string,
      refSource: "library" | "custom",
      childId: string,
      rewardCents: number,
      recurringCadence: RecurringCadence = "none",
    ) => {
      setState((s) => {
        const exists = s.assignments.some(
          (a) =>
            a.type === "chore" &&
            a.refId === refId &&
            a.childId === childId &&
            a.status !== "completed",
        );
        if (exists) return s;
        const a: Assignment = {
          id: makeId("a"),
          type: "chore",
          refId,
          refSource,
          childId,
          status: "assigned",
          rewardCents,
          createdAt: Date.now(),
          recurringCadence,
        };
        return { ...s, assignments: [...s.assignments, a] };
      });
    },
    [],
  );

  const setAllowance = useCallback(
    (childId: string, cents: number, cadence: AllowanceCadence) => {
      setState((s) => ({
        ...s,
        children: s.children.map((c) =>
          c.id === childId
            ? { ...c, allowanceCents: cents, allowanceCadence: cadence }
            : c,
        ),
      }));
    },
    [],
  );

  const clearAllowance = useCallback((childId: string) => {
    setState((s) => ({
      ...s,
      children: s.children.map((c) =>
        c.id === childId
          ? { ...c, allowanceCents: undefined, allowanceCadence: undefined, lastAllowanceAt: undefined }
          : c,
      ),
    }));
  }, []);

  const markPaidInCash = useCallback((childId: string, amountCents: number) => {
    setState((s) => {
      const child = s.children.find((c) => c.id === childId);
      if (!child || child.balanceCents < amountCents) return s;
      notifyCashPayment(child.name, amountCents);
      const cashRecord: Assignment = {
        id: makeId("cash"),
        type: "chore",
        refId: "cash-payment",
        refSource: "custom",
        childId,
        status: "completed",
        rewardCents: -amountCents,
        createdAt: Date.now(),
        completedAt: Date.now(),
        isCashPayment: true,
      };
      return {
        ...s,
        children: s.children.map((c) =>
          c.id === childId
            ? { ...c, balanceCents: Math.max(0, c.balanceCents - amountCents) }
            : c,
        ),
        assignments: [...s.assignments, cashRecord],
      };
    });
  }, []);

  const removeAssignment = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      assignments: s.assignments.filter((a) => a.id !== id),
    }));
  }, []);

  const completeLesson = useCallback((assignmentId: string, score: number) => {
    setState((s) => {
      const a = s.assignments.find((x) => x.id === assignmentId);
      if (!a || a.type !== "lesson" || a.status === "completed") return s;
      const lesson =
        getLesson(a.refId) ??
        s.aiLessons.find((l) => l.id === a.refId) ??
        libraryLessonsRef.current.find((l) => l.id === a.refId);
      const isPerfect = lesson ? score === lesson.quiz.length : false;
      const updated: Assignment = {
        ...a,
        status: "completed",
        quizScore: score,
        completedAt: Date.now(),
      };
      const newChildren = s.children.map((c) => {
        if (c.id !== a.childId) return c;
        let next = { ...c, balanceCents: c.balanceCents + a.rewardCents };
        if (isPerfect && next.level < MAX_LEVEL) {
          const progress = next.levelProgress + 1;
          if (progress >= LESSONS_PER_LEVEL) {
            next = { ...next, level: next.level + 1, levelProgress: 0 };
          } else {
            next = { ...next, levelProgress: progress };
          }
        }
        return next;
      });
      return {
        ...s,
        assignments: s.assignments.map((x) => (x.id === assignmentId ? updated : x)),
        children: newChildren,
      };
    });
  }, []);

  const submitChorePhoto = useCallback(
    (assignmentId: string, photoUri: string) => {
      setState((s) => {
        const a = s.assignments.find((x) => x.id === assignmentId);
        if (a) {
          const child = s.children.find((c) => c.id === a.childId);
          const chore =
            a.refSource === "library"
              ? getPrefilledChore(a.refId)
              : s.customChores?.find?.((c) => c.id === a.refId);
          if (child && chore) {
            notifyChoreSubmitted(chore.title, child.name);
          }
        }
        return {
          ...s,
          assignments: s.assignments.map((a) =>
            a.id === assignmentId
              ? { ...a, status: "submitted", photoUri, submittedAt: Date.now() }
              : a,
          ),
        };
      });
    },
    [],
  );

  const approveChore = useCallback((assignmentId: string) => {
    setState((s) => {
      const a = s.assignments.find((x) => x.id === assignmentId);
      if (!a || a.type !== "chore" || a.status === "completed") return s;
      const child = s.children.find((c) => c.id === a.childId);
      const chore =
        a.refSource === "library"
          ? getPrefilledChore(a.refId)
          : s.customChores?.find?.((c) => c.id === a.refId);
      if (child && chore) {
        notifyChoreApproved(chore.title, a.rewardCents, child.name);
      }
      const updated: Assignment = {
        ...a,
        status: "completed",
        completedAt: Date.now(),
      };
      const newAssignments = s.assignments.map((x) =>
        x.id === assignmentId ? updated : x,
      );
      if (a.recurringCadence && a.recurringCadence !== "none") {
        const recurring: Assignment = {
          id: makeId("a"),
          type: "chore",
          refId: a.refId,
          refSource: a.refSource,
          childId: a.childId,
          status: "assigned",
          rewardCents: a.rewardCents,
          createdAt: Date.now(),
          recurringCadence: a.recurringCadence,
        };
        newAssignments.push(recurring);
      }
      const newChildren = s.children.map((c) =>
        c.id === a.childId
          ? { ...c, balanceCents: c.balanceCents + a.rewardCents }
          : c,
      );
      return { ...s, assignments: newAssignments, children: newChildren };
    });
  }, []);

  const rejectChore = useCallback((assignmentId: string) => {
    setState((s) => {
      const a = s.assignments.find((x) => x.id === assignmentId);
      if (a) {
        const child = s.children.find((c) => c.id === a.childId);
        const chore =
          a.refSource === "library"
            ? getPrefilledChore(a.refId)
            : s.customChores?.find?.((c) => c.id === a.refId);
        if (child && chore) {
          notifyChoreRejected(chore.title, child.name);
        }
      }
      return {
        ...s,
        assignments: s.assignments.map((a) =>
          a.id === assignmentId
            ? { ...a, status: "assigned", photoUri: undefined, submittedAt: undefined }
            : a,
        ),
      };
    });
  }, []);

  const getWishlistGoal = useCallback(
    (childId: string): WishlistGoal | undefined => {
      const goal = state.wishlistGoals.find(
        (g) => g.childId === childId && g.status !== "purchased",
      );
      if (!goal) return undefined;
      const child = state.children.find((c) => c.id === childId);
      const computedStatus: WishlistGoalStatus =
        child && child.balanceCents >= goal.priceCents ? "ready" : "saving";
      return { ...goal, status: computedStatus };
    },
    [state.wishlistGoals, state.children],
  );

  const setWishlistGoal = useCallback(
    (childId: string, title: string, priceCents: number) => {
      setState((s) => {
        const child = s.children.find((c) => c.id === childId);
        if (!child) return s;
        const newGoal: WishlistGoal = {
          id: makeId("wg"),
          childId,
          title: title.trim(),
          priceCents,
          status: child.balanceCents >= priceCents ? "ready" : "saving",
          createdAt: Date.now(),
        };
        const filtered = s.wishlistGoals.filter(
          (g) => g.childId !== childId || g.status === "purchased",
        );
        return { ...s, wishlistGoals: [...filtered, newGoal] };
      });
    },
    [],
  );

  const purchaseWishlistGoal = useCallback((childId: string) => {
    setState((s) => {
      const goal = s.wishlistGoals.find(
        (g) => g.childId === childId && g.status !== "purchased",
      );
      const child = s.children.find((c) => c.id === childId);
      if (!goal || !child || child.balanceCents < goal.priceCents) return s;
      return {
        ...s,
        children: s.children.map((c) =>
          c.id === childId
            ? { ...c, balanceCents: Math.max(0, c.balanceCents - goal.priceCents) }
            : c,
        ),
        wishlistGoals: s.wishlistGoals.map((g) =>
          g.id === goal.id
            ? { ...g, status: "purchased" as WishlistGoalStatus, purchasedAt: Date.now() }
            : g,
        ),
      };
    });
  }, []);

  const clearWishlistGoal = useCallback((childId: string) => {
    setState((s) => ({
      ...s,
      wishlistGoals: s.wishlistGoals.filter(
        (g) => !(g.childId === childId && g.status !== "purchased"),
      ),
    }));
  }, []);

  const getAssignmentsForChild = useCallback(
    (childId: string) => state.assignments.filter((a) => a.childId === childId),
    [state.assignments],
  );

  const getActiveLessonForChild = useCallback(
    (childId: string, lessonId: string) =>
      state.assignments.find(
        (a) =>
          a.type === "lesson" &&
          a.refId === lessonId &&
          a.childId === childId &&
          a.status !== "completed",
      ),
    [state.assignments],
  );

  const getActiveChoreAssignment = useCallback(
    (childId: string, refId: string) =>
      state.assignments.find(
        (a) =>
          a.type === "chore" &&
          a.refId === refId &&
          a.childId === childId &&
          a.status !== "completed",
      ),
    [state.assignments],
  );

  const getChild = useCallback(
    (id: string) => state.children.find((c) => c.id === id),
    [state.children],
  );

  const totalEarnedAllChildren = useMemo(
    () =>
      state.assignments
        .filter((a) => a.status === "completed" && !a.isCashPayment && a.rewardCents > 0)
        .reduce((sum, a) => sum + a.rewardCents, 0),
    [state.assignments],
  );

  const pendingApprovalsCount = useMemo(
    () =>
      state.assignments.filter(
        (a) => a.type === "chore" && a.status === "submitted",
      ).length,
    [state.assignments],
  );

  const readyGoalsCount = useMemo(
    () =>
      state.wishlistGoals.filter((g) => {
        if (g.status === "purchased") return false;
        const child = state.children.find((c) => c.id === g.childId);
        return child ? child.balanceCents >= g.priceCents : false;
      }).length,
    [state.wishlistGoals, state.children],
  );

  const value: AppContextValue = {
    ...state,
    ready,
    completeSetup,
    resetAll,
    setMode,
    setCurrentChildId,
    switchToKid,
    switchToParent,
    changePin,
    addChild,
    removeChild,
    addCustomChore,
    removeCustomChore,
    addAiLesson,
    removeAiLesson,
    libraryLessons,
    setLibraryLessons,
    findLesson,
    setReminder,
    assignLesson,
    assignChore,
    setAllowance,
    clearAllowance,
    markPaidInCash,
    removeAssignment,
    updateAssignmentReward,
    completeLesson,
    submitChorePhoto,
    approveChore,
    rejectChore,
    acceptInvite,
    getAssignmentsForChild,
    getActiveLessonForChild,
    getActiveChoreAssignment,
    getChild,
    getWishlistGoal,
    setWishlistGoal,
    purchaseWishlistGoal,
    clearWishlistGoal,
    totalEarnedAllChildren,
    pendingApprovalsCount,
    readyGoalsCount,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}

export const AVAILABLE_CHILD_COLORS = CHILD_COLORS;

export function formatMoney(cents: number): string {
  const abs = Math.abs(cents);
  const dollars = abs / 100;
  return cents < 0 ? `-$${dollars.toFixed(2)}` : `$${dollars.toFixed(2)}`;
}

