// src/utils/validators.js

/**
 * Validate if input is a valid mobile number (10 digits India)
 */
export function isValidMobile(input) {
  const regex = /^[6-9]\d{9}$/;
  return regex.test(input);
}

/**
 * Validate if input is a valid IP Address (IPv4)
 */
export function isValidIP(input) {
  const regex =
    /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
  return regex.test(input);
}
