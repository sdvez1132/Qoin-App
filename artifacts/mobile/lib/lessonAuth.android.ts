import { setAuthTokenGetter } from "@workspace/api-client-react";

// Metro resolves this file instead of the legacy module on Android, so the
// legacy key is never inlined into the Android app, even in a shared workspace.
export function configureLessonAuth() {
  setAuthTokenGetter(null);
}
