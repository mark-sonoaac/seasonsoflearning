export const BAND_COLORS = {
  red:    { hex: '#e53935', bg: '#ffe5e5', text: '#b71c1c' },
  blue:   { hex: '#1976d2', bg: '#e3f2fd', text: '#0d47a1' },
  green:  { hex: '#43a047', bg: '#e8f5e9', text: '#1b5e20' },
  yellow: { hex: '#f5c842', bg: '#fff9e6', text: '#7a5f00' },
  orange: { hex: '#f07c3e', bg: '#fff3e0', text: '#bf360c' },
  purple: { hex: '#9b59b6', bg: '#f3e5f5', text: '#4a148c' },
};

export const AGE_GROUPS = {
  '0-5':  { label: 'Ages 0-5',  bg: '#fce4f3', text: '#880e4f' },
  '6-7':  { label: 'Ages 6-7',  bg: '#e3f2fd', text: '#0d47a1' },
  '8-15': { label: 'Ages 8-15', bg: '#e8f5e9', text: '#1b5e20' },
};

export const ACTIVITY_CATEGORIES = {
  Art:      { className: 'chip-art'    },
  Sports:   { className: 'chip-sports' },
  STEM:     { className: 'chip-stem'   },
  Music:    { className: 'chip-music'  },
  Drama:    { className: 'chip-drama'  },
  Swimming: { className: 'chip-swim'   },
};

export function getAgeGroup(age) {
  if (age <= 5) return '0-5';
  if (age <= 7) return '6-7';
  return '8-15';
}
