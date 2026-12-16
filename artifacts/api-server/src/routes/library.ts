import { Router } from "express";
import { LESSON_LIBRARY } from "../data/lesson-library";

const router = Router();

router.get("/lessons/library", (req, res) => {
  res.json(LESSON_LIBRARY);
});

export default router;
