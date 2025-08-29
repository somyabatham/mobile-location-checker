import React, { useState } from 'react';
import PropTypes from 'prop-types';
import styles from './InputForm.module.css';
import { isValidMobile } from '../../utils/validators'; // fixed import

// InputForm handles phone number input, validation and submission
export default function InputForm({ onLookup, loading }) {
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  // When user submits form
  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // Validate phone using validator util
    if (!isValidMobile(phone)) {
      setError('Enter a valid 10-digit Indian mobile number (numbers only).');
      return;
    }

    // Call parent's handler
    onLookup(phone);
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <label className={styles.label} htmlFor="phone">Mobile Number</label>
      <input
        id="phone"
        name="phone"
        className={styles.input}
        placeholder="e.g. 9876543210"
        value={phone}
        onChange={(e) => setPhone(e.target.value.replace(/[^0-9]/g, ''))} // allow only digits
        maxLength={10}
        disabled={loading}
      />

      {error && <div className={styles.error}>{error}</div>}

      <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
        <button type="submit" className={styles.button} disabled={loading}>
          {loading ? 'Looking up…' : 'Lookup Location'}
        </button>
        <button
          type="button"
          className={styles.secondary}
          onClick={() => { setPhone(''); setError(''); }}
          disabled={loading}
        >
          Clear
        </button>
      </div>

      <p className={styles.hint}>
        This app uses <strong>mock</strong> data for demonstration — not for real tracking.
      </p>
    </form>
  );
}

// PropTypes
InputForm.propTypes = {
  onLookup: PropTypes.func.isRequired,
  loading: PropTypes.bool,
};

InputForm.defaultProps = {
  loading: false,
};
