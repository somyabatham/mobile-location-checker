import React, { useState, useEffect } from 'react';
import PropTypes from 'prop-types';
import styles from './MapComponent.module.css';

// Google Maps React wrapper
import { GoogleMap, Marker, InfoWindow, useJsApiLoader } from '@react-google-maps/api';

/**
  MapComponent (Google Maps)
  - Uses @react-google-maps/api for rendering Google Maps.
  - Reads `location` prop { lat, lng, city, country } and shows marker + InfoWindow.
  - If no location provided, it shows a default center (India).
  
   IMPORTANT: 
  Make sure you have a `.env` file at project root with:
  REACT_APP_GOOGLE_MAPS_API_KEY=your_api_key_here
 */

const containerStyle = {
  width: '100%',
  height: '400px',
  borderRadius: '8px',
  overflow: 'hidden',
};

// Default center → India map
const defaultCenter = { lat: 22.5937, lng: 78.9629 };

export default function MapComponent({ location }) {
  const [mapCenter, setMapCenter] = useState(defaultCenter);
  const [selectedMarker, setSelectedMarker] = useState(null);

  //  Import API key from .env (never hardcode in code)
  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

  // Load Google Maps script
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: apiKey || '', // if .env not configured → empty string
  });

  //  Update map center whenever location changes
  useEffect(() => {
    if (location && location.lat && location.lng) {
      setMapCenter({ lat: location.lat, lng: location.lng });
    }
  }, [location]);

  //  Error while loading Google Maps API
  if (loadError) {
    return <div className={styles.error}> Error loading Google Maps API. Please check API key.</div>;
  }

  // ⏳ Still loading
  if (!isLoaded) {
    return <div className={styles.loading}>⏳ Loading map...</div>;
  }

  return (
    <div className={styles.mapWrapper}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={mapCenter} //Dynamically set center
        zoom={location ? 10 : 5} // if location → zoom in else show whole India
      >
        {/* Show marker only if location is provided */}
        {location && (
          <Marker
            position={{ lat: location.lat, lng: location.lng }}
            onClick={() => setSelectedMarker(location)} // when marker clicked → show InfoWindow
          />
        )}

        {/*  InfoWindow for marker (popup with city + coords) */}
        {selectedMarker && (
          <InfoWindow
            position={{ lat: selectedMarker.lat, lng: selectedMarker.lng }}
            onCloseClick={() => setSelectedMarker(null)}
          >
            <div className={styles.infoWindow}>
              <h4>{selectedMarker.city || 'Unknown City'}</h4>
              <p>{selectedMarker.country || 'Unknown Country'}</p>
              <p>
                 Lat: {selectedMarker.lat}, Lng: {selectedMarker.lng}
              </p>
            </div>
          </InfoWindow>
        )}
      </GoogleMap>
    </div>
  );
}

MapComponent.propTypes = {
  location: PropTypes.shape({
    lat: PropTypes.number,
    lng: PropTypes.number,
    city: PropTypes.string,
    country: PropTypes.string,
  }),
};
