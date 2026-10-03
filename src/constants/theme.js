import { FEE_STATUS, STATUS } from './rules';

export const COLORS = {
  background: '#FAF7F0',
  card: '#FFFFFF',
  text: '#1A2433',
  muted: '#6E6A60',
  border: '#E8E1D0',
  primary: '#1E3A5F',
  primarySoft: '#E6ECF3',
  onPrimary: '#FFFFFF',
  // Sand gold is decoration only (borders, stars, dots); it fails contrast as body text.
  accent: '#C9A227',
  accentSoft: '#F4ECD8',
  star: '#C9A227',
  safe: '#2E9E6A',
  // Orange, not amber, so "caution" never reads as the gold brand accent.
  caution: '#E07A1F',
  risk: '#D9443F',
  riskSoft: '#FDECEC',
};

export const STATUS_META = {
  [STATUS.SAFE]: { label: 'Safe', color: COLORS.safe },
  [STATUS.CAUTION]: { label: 'Caution', color: COLORS.caution },
  [STATUS.RISK]: { label: 'At risk', color: COLORS.risk },
};

export const FEE_STATUS_META = {
  [FEE_STATUS.PAID]: { label: 'Paid', color: COLORS.safe },
  [FEE_STATUS.DUE]: { label: 'Due', color: COLORS.caution },
  [FEE_STATUS.OVERDUE]: { label: 'Overdue', color: COLORS.risk },
};

// chart-kit wants an rgba function; this is COLORS.primary as RGB.
export const PRIMARY_RGB = '30, 58, 95';

export const SPACING = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const RADIUS = { sm: 8, md: 14, pill: 999 };
