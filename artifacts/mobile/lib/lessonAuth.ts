import { setAuthTokenGetter } from "@workspace/api-client-react";

export function configureLessonAuth() {
  const key = process.env.EXPO_PUBLIC_LESSONS_API_KEY;
  if (key) setAuthTokenGetter(() => key);
}
