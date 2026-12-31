import { GOVERNORATES, cazaLabel } from '../../data/places.js';
import { t } from '../../i18n.js';
import './MapBreadcrumb.css';

/** Lebanon › Governorate › Caza. Every step but the last leads back up. */
export default function MapBreadcrumb({ place, onPlaceChange }) {
  const { governorate, caza } = place;

  if (!governorate) {
    return (
      <div className="map-breadcrumb">
        <b>{t('lebanon')}</b>
      </div>
    );
  }

  const governorateName = GOVERNORATES[governorate].name;

  return (
    <div className="map-breadcrumb">
      <button type="button" onClick={() => onPlaceChange({})}>
        {t('lebanon')}
      </button>
      {t('breadcrumbSeparator')}
      {caza ? (
        <>
          <button type="button" onClick={() => onPlaceChange({ governorate })}>
            {governorateName}
          </button>
          {t('breadcrumbSeparator')}
          <b>{cazaLabel(caza)}</b>
        </>
      ) : (
        <b>{governorateName}</b>
      )}
    </div>
  );
}
