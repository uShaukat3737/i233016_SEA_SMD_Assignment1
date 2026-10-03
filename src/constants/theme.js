import { FEE_STATUS, STATUS } from './rules';

export const COLORS = {
  background: '#F3F5FA',
  card: '#FFFFFF',
  text: '#1B2333',
  muted: '#6B7385',
  border: '#E2E6EF',
  primary: '#3D5AFE',
  primarySoft: '#E8ECFF',
  star: '#F5B301',
  safe: '#2E9E6A',
  caution: '#E39B12',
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

export const SPACING = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 };

export const RADIUS = { sm: 8, md: 14, pill: 999 };
