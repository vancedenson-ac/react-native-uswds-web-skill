# RN-USWDS Components

React Native component library that mirrors the [U.S. Web Design System (USWDS)](https://designsystem.digital.gov) for use in mobile (and Expo) apps. Design tokens are mapped from USWDS to a React Native theme; components use **Pressable**, **StyleSheet**, and **react-native-reanimated** for subtle, production-ready animations.

## Design token mapping (USWDS → RN)

| USWDS | React Native theme |
|-------|--------------------|
| **Spacing** | `units(n)` → 8px base; `spacing['2']` = 16, `spacing.card` = 160, etc. |
| **Colors** | Theme tokens: `base`, `primary`, `primary-vivid`, `secondary`, `accent-cool`, `accent-warm`, state colors (`success`, `warning`, `error`, `info`) |
| **Typography** | `fontSizes`, `lineHeights`, `fontWeights` (body, lead, small, h1–h6) |
| **Radius** | `radius[1]` = 4px, `radius[2]` = 8px, etc. |
| **Shadow** | `shadow['1']` … `shadow['4']` (elevation + shadowOpacity/Radius/Offset) |
| **Z-index** | `zIndex.dropdown`, `zIndex.modal`, etc. |
| **Opacity** | `opacity['50']` = 0.5, etc. |

## Installation

Use the library from the repo (or copy `rn-uswds-components` into your app). Peer dependencies:

- `react`
- `react-native`
- `react-native-reanimated`

## Usage

### Theme provider (optional)

Wrap your app to override theme tokens:

```tsx
import { USWDSThemeProvider, USAButton, USACard } from './rn-uswds-components';

function App() {
  return (
    <USWDSThemeProvider theme={{ colors: { primary: '#custom' } }}>
      <USAButton onPress={() => {}}>Submit</USAButton>
      <USACard title="Card" footer={<USAButton>Action</USAButton>}>
        Content
      </USACard>
    </USWDSThemeProvider>
  );
}
```

### Components

- **Button** — `USAButton`, `USAButtonGroup` (primary, secondary, outline, accent, base, danger, ghost; big/medium/small)
- **Link** — `USALink` (default, muted, nav)
- **Tag** — `USATag` (default, success, warning, error, info, outline)
- **Alert** — `USAAlert` (info, success, warning, error; optional heading)
- **Card** — `USACard` (title, footer, onPress, elevated)
- **Accordion** — `USAAccordion` (items: id, title, content; bordered, multiselect)
- **Summary box** — `USASummaryBox` (heading, list)
- **Text input** — `USATextInput` (label, hint, error, size)
- **Checkbox** — `USACheckbox`
- **Radio** — `USARadio` (options, value, onChange)
- **Select** — `USASelect` (options, value, modal picker)
- **Modal** — `USAModal` (visible, onClose, title, primary/secondary actions)
- **List** — `USAList` (unordered, ordered, unstyled)
- **Table** — `USATable` (columns, data, striped, compact)
- **Breadcrumb** — `USABreadcrumb` (items: label, onPress)
- **Pagination** — `USAPagination` (page, totalPages, onPageChange)
- **Typography** — `USATypography` (variant: h1–h6, body, lead, small)
- **Banner** — `USABanner` (government site banner)
- **Site alert** — `USASiteAlert` (sitewide alert, dismissible)
- **Grid** — `USAGrid` (maxWidth, paddingX, paddingY)

All interactive components use subtle press animations (scale/opacity via Reanimated where available, opacity-only on web).

## Folder structure

```
rn-uswds-components/
├── theme/           # Design tokens, ThemeContext, useUSWDSTheme
├── hooks/           # usePressAnimation
├── components/
│   ├── Button/
│   ├── Link/
│   ├── Tag/
│   ├── Alert/
│   ├── Card/
│   ├── Accordion/
│   ├── SummaryBox/
│   ├── TextInput/
│   ├── Checkbox/
│   ├── Radio/
│   ├── Select/
│   ├── Modal/
│   ├── List/
│   ├── Table/
│   ├── Breadcrumb/
│   ├── Pagination/
│   ├── Typography/
│   ├── Banner/
│   ├── SiteAlert/
│   └── Grid/
├── index.ts         # Barrel exports
├── package.json
└── README.md
```

## References

- [USWDS](https://designsystem.digital.gov) — Design system
- [USWDS GitHub](https://github.com/uswds/uswds) — Source
- [Design tokens](https://designsystem.digital.gov/design-tokens/) — Color, spacing, typesetting
- [Components](https://designsystem.digital.gov/components/overview/) — Component list
