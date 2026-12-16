# Qoin Wealth — Store Release Log

A record of every App Store (iOS) and Google Play (Android) release, with the release notes used for each store. Add the newest release at the top.

**Rules to remember**
- **App Store text:** Don't mention Android, Google Play or other platforms. Apple rejects this under Guideline 2.3.10.
- **iOS:** Each new release needs a higher version number than the last approved one. Expo Launch sets the build number automatically.
- **Android:** Each upload needs a higher version code than the last Play upload. Release notes are limited to 500 characters per language.
- Version numbers are set in `artifacts/mobile/app.json` (`version`, `android.versionCode`).

---

## Version 1.0.1

### App Store (iOS)

| Field | Value |
|---|---|
| Version | 1.0.1 |
| Build | 23 (number set by Expo Launch) |
| Uploaded | December 7, 2026 via Replit Expo Launch |
| Status | Approved by App Review (version 1.0.1, build 23). |
| Previous release | 1.0 (build 17) |
| Apple notes | ITMS-90725 warning (built with iOS 26.4 SDK; Xcode 27 / iOS 27 SDK required from April 2027). Doesn't block this release. |

**What's New in This Version**

```
What's new in Qoin Wealth 1.0.1

MORE LESSONS FOR EVERY AGE
• 240 personal finance lessons, now organized into three age groups: 12–14, 14–16 and 16–18. Each age group has 80 lessons.
• Lessons are grouped into Basics, Habits and Planning, so you can choose what your child learns next.
• Lessons for older teens go deeper into real-world money decisions.
• 70 lessons stay available even when your device is offline.

EASIER FAMILY SETUP
• Invite links for adding a child on their own device are now more reliable, including when shared through messaging apps.
• Share Qoin Wealth with other parents from the Family tab.

A SMOOTHER EXPERIENCE
• Lesson and chore cards look clearer in dark mode.
• Visual fixes for cards and lists throughout the app.
• Updated to the latest platform technology for better speed and stability.

Thank you for raising money-smart kids with Qoin Wealth! If you enjoy the app, a rating or review helps other families find us.
```

### Google Play (Android)

| Field | Value |
|---|---|
| Version name | 1.0.1 |
| Version code | 8 — pinned react-native-purchases 10.5.0. Its Android hybrid library 18.26.0 uses purchases-store-amazon 10.15.1, which removes the global `-dontoptimize` rule. Retains the optimizing R8 rules and Android Gradle Plugin 8.12.3. |
| Build 7 | Expo bundle inspected: R8 8.12.22 reported 81.44% obfuscation, 81.50% shrinking and 0% optimization. RevenueCat's Amazon component 10.2.0 disabled optimization globally. |
| Build 6 | Uploaded and saved in Play Console. Download size 24.6 MB versus 35.7 MB for code 5. Shrinking and obfuscation enabled, optimization disabled; R8 8.12.14 statistics unreliable. |
| Status | Source prepared; new production bundle, Play DEX scores and Android device checks pending |
| Prior candidate | 1.0.1 (5) uploaded to Google Play; Play reported 2% obfuscation, below 25%. Not confirmed live. |
| Last confirmed public version | 1.0.0 (4) |
| Listing package | `generated-artifacts/google-play-release/` (ZIP: `generated-artifacts/Qoin-Wealth-Google-Play-1.0.1.zip`) |

**Release notes (403 of 500 characters)**

```
What’s new in Qoin Wealth 1.0.1:
• 240 personal finance lessons for ages 12–14, 14–16 and 16–18
• Lessons grouped into Basics, Habits and Planning
• Deeper lessons for older teens
• 70 lessons available offline
• More reliable family invite links
• Share Qoin Wealth with other parents from the Family tab
• Clearer cards in dark mode and visual fixes throughout
• Performance and stability improvements
```

---

## Version 1.0

### App Store (iOS)

| Field | Value |
|---|---|
| Version | 1.0 |
| Last build | 17 |
| Status | Approved |

### Google Play (Android)

| Field | Value |
|---|---|
| Version code | 3 (historical), then 4 (1.0.0) |
| Status | Code 4 confirmed available on Google Play |
