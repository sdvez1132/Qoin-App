# Android scroll-edge shadow check

This Maestro flow checks the app's real `Card` component at both ends of a long
Android scroll view. It saves a screenshot at the top card and another at the
bottom card so the shadows can be visually reviewed for clipping.

## Run it

1. Install Maestro and connect an Android device or emulator with the Qoin
   development build installed.
2. Start Metro and open the development build on that device. The app must be
   connected to this project's development server.
3. From the repository root, run:

   ```sh
   pnpm --filter @workspace/mobile run test:android:scroll-shadows
   ```

Maestro's test report contains `scroll-shadow-top-edge` and
`scroll-shadow-bottom-edge`. Review both captures: the shadow should remain
visible around the top and bottom cards. The route and test cards are available
in development builds and in the production-only runtime smoke build described
below.

## Production runtime shadow-warning check

The pull-request workflow builds and launches an Android release APK in an
emulator, captures Android Logcat while the app runs, and fails if the log
contains a deprecated React Native shadow warning. The flow completes first-run
setup, opens the Home, Lessons, Tasks, and Family screens, then checks the top
and bottom cards on the Android shadow-regression screen.

The runtime check covers Android only. It does not launch an iOS simulator or
exercise the web app. The shadow-regression screen is enabled only when
`EXPO_PUBLIC_RUNTIME_SHADOW_SMOKE=1`; normal production builds keep it hidden.
The workflow uploads the captured runtime log for inspection.
