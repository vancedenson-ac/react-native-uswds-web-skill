# React Native USWDS Demo (testuswds)

Expo app demonstrating [U.S. Web Design System (USWDS)](https://designsystem.digital.gov) in React Native. Built with a local **USWDS component library** (`uswds/`) that provides design tokens, USA-prefixed components, and government-style UI for iOS, Android, and web.

This repo can be used as a template or reference for starting new React Native applications with USWDS. It was created with the help of the [React Native USWDS Agent Skill](https://github.com/vancedenson-ac/react-native-uswds).

---

## What’s in this app

- **Expo (SDK 54)** with **expo-router** — file-based routing, tabs.
- **Local USWDS library** (`uswds/`) — theme (tokens, `USWDSThemeProvider`, `useUSWDSTheme`), `usePressAnimation`, and USA-prefixed components (Button, Card, Alert, Table, Modal, form controls, Typography, Banner, SiteAlert, Grid, etc.).
- **Screens:** Home (banner, alerts, summary box, cards, quick actions) and Inventory (table, tags, chart).
- **Design tokens** — colors, spacing (`theme.units(n)`), typography, radius, shadow, z-index aligned with USWDS.

---

## Prerequisites

- **Node.js** 18+
- **npm** or **yarn**
- **Expo CLI** (optional; `npx expo` is enough)
- **iOS:** Xcode (Mac). **Android:** Android Studio / SDK. **Web:** browser.

---

## Setup and run

```bash
# Clone (or use this folder)
cd testuswds

# Install dependencies
npm install

# Start dev server (choose platform in terminal or press w/a/i for web/android/ios)
npm start
# or: npx expo start
```

- **Web:** `npm run web` or press `w` after `npm start`
- **Android:** `npm run android` or press `a`
- **iOS:** `npm run ios` or press `i` (Mac only)

---

## How to use USWDS in this app

### 1. Wrap the app with the theme provider

In the root layout, wrap your tree with `USWDSThemeProvider` so all screens and components can use the theme:

```tsx
// app/_layout.tsx
import { USWDSThemeProvider } from '@/uswds';

export default function RootLayout() {
  return (
    <USWDSThemeProvider>
      <Stack>...</Stack>
    </USWDSThemeProvider>
  );
}
```

Optional: override tokens by passing a partial `theme`:

```tsx
<USWDSThemeProvider theme={{ colors: { primary: '#0050d8' } }}>
  ...
</USWDSThemeProvider>
```

### 2. Use the theme hook for tokens

Use `useUSWDSTheme()` for colors, spacing, typography, radius, shadow, and z-index. **Do not hardcode** USWDS values:

```tsx
import { useUSWDSTheme } from '@/uswds';

function MyScreen() {
  const theme = useUSWDSTheme();

  return (
    <View style={{
      backgroundColor: theme.colors['base-lightest'],
      padding: theme.units(2),
      borderRadius: theme.radius[2],
    }}>
      ...
    </View>
  );
}
```

Common tokens:

- **Spacing:** `theme.units(n)` (8px base), `theme.spacing['2']`, `theme.spacing.card`
- **Colors:** `theme.colors.primary`, `theme.colors['base-dark']`, `theme.colors.error`
- **Typography:** `theme.fontSizes`, `theme.lineHeights`, `theme.fontWeights`
- **Radius:** `theme.radius[1]`, `theme.radius[2]`
- **Shadow / z-index:** `theme.shadow['1']`, `theme.zIndex.modal`

### 3. Use USA-prefixed components

Import from the `uswds` barrel and use USA components instead of rebuilding UI from raw `View`/`Text`/`Pressable`:

```tsx
import {
  USAGrid,
  USATypography,
  USAButton,
  USACard,
  USAAlert,
  USATable,
  useUSWDSTheme,
} from '@/uswds';

export default function HomeScreen() {
  const theme = useUSWDSTheme();

  return (
    <ScrollView style={{ backgroundColor: theme.colors['base-lightest'] }}>
      <USAGrid paddingX={2} paddingY={2}>
        <USATypography variant="h1">Page title</USATypography>
        <USAButton variant="primary" onPress={() => {}}>Submit</USAButton>
        <USACard title="Card title">Content</USACard>
        <USAAlert variant="info" heading="Notice">Message</USAAlert>
      </USAGrid>
    </ScrollView>
  );
}
```

Available components (see `uswds/index.ts` and `uswds/README.md`): **USAButton**, **USAButtonGroup**, **USALink**, **USATag**, **USAAlert**, **USACard**, **USAAccordion**, **USASummaryBox**, **USATextInput**, **USACheckbox**, **USARadio**, **USASelect**, **USAModal**, **USAList**, **USATable**, **USABreadcrumb**, **USAPagination**, **USATypography**, **USABanner**, **USASiteAlert**, **USAGrid**.

### 4. Styling with StyleSheet and theme

Use `StyleSheet.create` for static styles and theme tokens for values:

```tsx
const styles = StyleSheet.create({
  box: {
    padding: theme.units(2),
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radius[2],
  },
});
```

Use `useMemo` when styles depend on `theme` so they update if the theme override changes.

---

## Starting a new React Native app with USWDS

Use this repo as a reference or starting point.

1. **Create an Expo app**
   ```bash
   npx create-expo-app@latest my-uswds-app
   cd my-uswds-app
   ```

2. **Add peer dependencies**
   ```bash
   npx expo install react-native-reanimated react-native-gesture-handler
   ```

3. **Add the USWDS library**
   - **Option A:** Copy the `uswds/` folder from this repo into your project (e.g. `src/uswds` or project root `uswds/`).
   - **Option B:** If you have a separate rn-uswds-components repo, add it as a local dependency or submodule and import from there.

4. **Wire the theme provider**
   - In your root layout (e.g. `app/_layout.tsx` or `App.tsx`), wrap the app with `USWDSThemeProvider`.
   - Ensure `react-native-reanimated` is imported before your components (e.g. in the root layout).

5. **Use tokens and components**
   - In screens and components, use `useUSWDSTheme()` for all colors, spacing, and typography.
   - Prefer USA-prefixed components over custom equivalents; use `Pressable` and `usePressAnimation` for custom tap targets (see `uswds/hooks/usePressAnimation.ts`).

6. **Optional: Use the React Native USWDS Agent Skill**
   - In Cursor: add the [react-native-uswds](https://github.com/vancedenson-ac/react-native-uswds) repo as a **Remote Rule (GitHub)** so the agent follows USWDS conventions, tokens, and accessibility when editing your app.

For full component APIs and token tables, see `uswds/README.md` and the official [USWDS design tokens](https://designsystem.digital.gov/design-tokens/) and [components](https://designsystem.digital.gov/components/overview/).

---

## Project structure

```
testuswds/
├── app/                    # Expo Router
│   ├── _layout.tsx         # Root layout, USWDSThemeProvider
│   └── (tabs)/
│       ├── index.tsx      # Home (banner, alerts, cards)
│       └── inventory.tsx   # Inventory (table, chart)
├── components/             # App-specific components
├── lib/                    # API helpers, types
├── uswds/                  # USWDS component library
│   ├── theme/              # Tokens, ThemeContext, useUSWDSTheme
│   ├── hooks/               # usePressAnimation
│   ├── components/          # USA-prefixed components
│   └── index.ts             # Barrel exports
├── assets/
├── package.json
└── README.md
```

---

## Scripts

| Command        | Description                |
|----------------|----------------------------|
| `npm start`   | Start Expo dev server      |
| `npm run web` | Start for web              |
| `npm run android` | Run on Android device/emulator |
| `npm run ios`  | Run on iOS simulator (Mac) |
| `npm run build` | Export static web build  |

---

## References

- [U.S. Web Design System](https://designsystem.digital.gov) — Design system and guidance
- [USWDS Design tokens](https://designsystem.digital.gov/design-tokens/) — Color, spacing, typesetting
- [USWDS Components](https://designsystem.digital.gov/components/overview/) — Component list
- [React Native USWDS Agent Skill](https://github.com/vancedenson-ac/react-native-uswds) — Cursor/Claude skill for USWDS RN development
- [Expo](https://docs.expo.dev) — Expo docs

---

## License

MIT. See [LICENSE](LICENSE).
