export function createRestartHandler(
  restartApp: () => Promise<unknown>,
  resetError: () => void,
  reportError: (message: string, error: unknown) => void = console.error,
): () => Promise<void> {
  return async () => {
    try {
      await restartApp();
    } catch (error) {
      reportError("Failed to restart app:", error);
      resetError();
    }
  };
}
