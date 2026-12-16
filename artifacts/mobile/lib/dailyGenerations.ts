import AsyncStorage from "@react-native-async-storage/async-storage";

function todayKey(): string {
  return `qoinwealth.gens.v1.${new Date().toISOString().slice(0, 10)}`;
}

type DailyRecord = Record<string, number>;

async function loadRecord(): Promise<DailyRecord> {
  try {
    const raw = await AsyncStorage.getItem(todayKey());
    if (!raw) return {};
    return JSON.parse(raw) as DailyRecord;
  } catch {
    return {};
  }
}

async function saveRecord(record: DailyRecord): Promise<void> {
  try {
    await AsyncStorage.setItem(todayKey(), JSON.stringify(record));
  } catch {
    // ignore
  }
}

export async function getDailyGenerationCount(childId: string): Promise<number> {
  const record = await loadRecord();
  return record[childId] ?? 0;
}

export async function incrementDailyGeneration(childId: string): Promise<number> {
  const record = await loadRecord();
  const next = (record[childId] ?? 0) + 1;
  record[childId] = next;
  await saveRecord(record);
  return next;
}

