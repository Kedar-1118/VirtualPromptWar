import { useApp } from '../../context/AppContext';
import './Badge.css';

export default function Badge() {
  const { user, t } = useApp();

  const statusMap = {
    'eligible-registered': { label: t('onboard_eligible_registered'), className: 'badge-green' },
    'eligible-not-registered': { label: t('onboard_eligible_unregistered'), className: 'badge-yellow' },
    'not-eligible': { label: t('onboard_not_eligible'), className: 'badge-red' },
  };

  const status = statusMap[user.eligibilityStatus] || statusMap['not-eligible'];

  return (
    <span className={`eligibility-badge badge ${status.className}`}>
      {status.label}
    </span>
  );
}
