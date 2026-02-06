/**
 * RN-USWDS Components
 * React Native component library mirroring the U.S. Web Design System (USWDS).
 * Design tokens mapped from USWDS → RN theme. Components use subtle native animations.
 *
 * @see https://designsystem.digital.gov
 * @see https://github.com/uswds/uswds
 */

// Theme
export {
  theme,
  spacing,
  units,
  colors,
  radius,
  fontSizes,
  lineHeights,
  fontWeights,
  zIndex,
  shadow,
  opacity,
  USWDSThemeProvider,
  useUSWDSTheme,
} from './theme';
export type { USWDSTheme, SpacingKey, ColorKey } from './theme';

// Hooks
export { usePressAnimation } from './hooks';

// Button
export { USAButton, USAButtonGroup } from './components/Button';
export type { USAButtonProps, ButtonVariant, ButtonSize, USAButtonGroupProps } from './components/Button';

// Link
export { USALink } from './components/Link';
export type { USALinkProps } from './components/Link';

// Tag
export { USATag } from './components/Tag';
export type { USATagProps, TagVariant } from './components/Tag';

// Alert
export { USAAlert } from './components/Alert';
export type { USAAlertProps, AlertVariant } from './components/Alert';

// Card
export { USACard } from './components/Card';
export type { USACardProps } from './components/Card';

// Accordion
export { USAAccordion } from './components/Accordion';
export type { USAAccordionProps, USAAccordionItemProps } from './components/Accordion';

// Summary box
export { USASummaryBox } from './components/SummaryBox';
export type { USASummaryBoxProps } from './components/SummaryBox';

// Form
export { USATextInput } from './components/TextInput';
export type { USATextInputProps } from './components/TextInput';
export { USACheckbox } from './components/Checkbox';
export type { USACheckboxProps } from './components/Checkbox';
export { USARadio } from './components/Radio';
export type { USARadioProps, USARadioOption } from './components/Radio';
export { USASelect } from './components/Select';
export type { USASelectProps, USASelectOption } from './components/Select';

// Modal
export { USAModal } from './components/Modal';
export type { USAModalProps } from './components/Modal';

// List
export { USAList } from './components/List';
export type { USAListProps, ListStyle } from './components/List';

// Table
export { USATable } from './components/Table';
export type { USATableProps, USATableColumn, SortDirection } from './components/Table';

// Breadcrumb
export { USABreadcrumb } from './components/Breadcrumb';
export type { USABreadcrumbProps, USABreadcrumbItem } from './components/Breadcrumb';

// Pagination
export { USAPagination } from './components/Pagination';
export type { USAPaginationProps } from './components/Pagination';

// Typography
export { USATypography } from './components/Typography';
export type { USATypographyProps, USAHeadingLevel, USABodySize } from './components/Typography';

// Banner & Site alert
export { USABanner } from './components/Banner';
export type { USABannerProps } from './components/Banner';
export { USASiteAlert } from './components/SiteAlert';
export type { USASiteAlertProps, SiteAlertVariant } from './components/SiteAlert';

// Grid
export { USAGrid } from './components/Grid';
export type { USAGridProps } from './components/Grid';
