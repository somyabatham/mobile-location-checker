// src/services/locationService.js
import mockLocations from './mockLocations.json';

/**
 * Get location by mobile or IP from mock DB
 */
export function getLocation(input) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const record = mockLocations.find(
        (loc) => loc.mobile === input || loc.ip === input
      );

      if (record) {
        resolve(record);
      } else {
        reject(new Error('Location not found.'));
      }
    }, 800); // simulate network delay
  });
}
