import { ACTIVITY_CATEGORIES } from '../../utils/colorBands';

export default function ActivityChip({ name, category }) {
  const cat = ACTIVITY_CATEGORIES[category] || { className: 'chip-art' };
  return (
    <div className={`activity-chip ${cat.className}`}>
      {name}
    </div>
  );
}
