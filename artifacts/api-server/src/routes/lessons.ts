import { Router, type IRouter } from "express";
import { GenerateLessonBody, GenerateLessonResponse } from "@workspace/api-zod";
import { openai } from "@workspace/integrations-openai-ai-server";
import { requireApiKey } from "../middlewares/auth.js";
import { sessionGuard } from "../middlewares/sessionGuard.js";
import { generateRateLimit } from "../middlewares/rateLimit.js";
import { dailyCapGuard } from "../middlewares/dailyCap.js";
import { childDailyCapGuard } from "../middlewares/childDailyCap.js";

const router: IRouter = Router();

const LEVEL_GUIDE: Record<number, string> = {
  1: "Level 1 — Coins & bills: identifying money, counting change, what money is for. Vocabulary should be very simple.",
  2: "Level 2 — Earn, save, spend: the three jars idea, simple savings goals, why we save before we spend.",
  3: "Level 3 — Needs vs wants: smart spending choices, comparing prices, opportunity cost in kid terms.",
  4: "Level 4 — Banking & interest: what a bank account does, simple interest, the intuition behind compound interest.",
  5: "Level 5 — Budgeting & investing basics: planning an allowance, what a stock is, diversification in plain words.",
};

router.post("/lessons/generate", requireApiKey, sessionGuard, generateRateLimit, dailyCapGuard, childDailyCapGuard, async (req, res, next) => {
  try {
    const body = GenerateLessonBody.parse(req.body);
    const completed = body.completedTitles ?? [];
    const guide = LEVEL_GUIDE[body.level] ?? LEVEL_GUIDE[1]!;

    const system = [
      "You are a friendly children's personal finance teacher writing short interactive lessons.",
      "Always return JSON that matches the requested schema exactly.",
      "Write at a reading level appropriate for the child's age.",
      "Keep paragraphs short (2-3 sentences) and use everyday examples.",
      "Quizzes must have one and only one correct answer; the others should be plausible but clearly wrong.",
      "Do not include profanity, scary topics, debt-shaming, or anything political.",
    ].join(" ");

    const user = [
      `Write a brand new personal finance lesson for ${body.childName}, age ${body.childAge}.`,
      guide,
      completed.length > 0
        ? `Avoid repeating these topics they already finished: ${completed.join("; ")}.`
        : "This is one of their first lessons, so make it inviting.",
      "Pick a focused single concept (not a survey).",
      "Suggest a reward in cents between 50 and 500 that fits the difficulty.",
      "Return: title, summary, category (one or two words), durationMin (1-5), suggestedRewardCents, body (3-5 short paragraphs), quiz (3 questions, each with 3 options and the index of the correct one).",
    ].join(" ");

    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      max_completion_tokens: 8192,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    if (!raw) {
      res.status(502).json({ message: "AI returned no content" });
      return;
    }

    let parsedJson: unknown;
    try {
      parsedJson = JSON.parse(raw);
    } catch {
      req.log.error({ raw }, "AI returned non-JSON content");
      res.status(502).json({ message: "AI response was not valid JSON" });
      return;
    }

    const result = GenerateLessonResponse.safeParse(parsedJson);
    if (!result.success) {
      req.log.error({ errors: result.error.issues }, "AI response failed schema validation");
      res
        .status(502)
        .json({ message: "AI response did not match expected lesson shape" });
      return;
    }

    res.json(result.data);
  } catch (err) {
    next(err);
  }
});

export default router;
