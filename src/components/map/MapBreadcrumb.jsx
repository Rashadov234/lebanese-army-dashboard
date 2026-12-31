import { GOVERNORATES } from '../../data/places.js';
import './MapBreadcrumb.css';

/** Lebanon › Governorate › Caza. Every step but the last leads back up. */
export default function MapBreadcrumb({ place, onPlaceChange }) {
  const { governorate, caza } = place;

  if (!governorate) {
    return (
      <div className="map-breadcrumb">
        <b>Lebanon</b>
      </div>
    );
  }

  const governorateName = GOVERNORATES[governorate].name;

  return (
    <div className="map-breadcrumb">
      <button type="button" onClick={() => onPlaceChange({})}>
        Lebanon
      </button>
      ›
      {caza ? (
        <>
          <button type="button" onClick={() => onPlaceChange({ governorate })}>
            {governorateName}
          </button>
          ›<b>{caza}</b>
        </>
      ) : (
        <b>{governorateName}</b>
      )}
    </div>
  );
}
