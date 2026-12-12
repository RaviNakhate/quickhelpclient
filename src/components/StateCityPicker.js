import React, { useMemo } from 'react';
import SelectField from './SelectField';
import { STATES, CITIES } from '../data/locations';

// Two linked select boxes. onChange receives { state, city }.
export default function StateCityPicker({ state, city, onChange, disabled }) {
  const cities = useMemo(() => {
    const base = CITIES[state] || [];
    // keep a GPS-detected city selectable even if it is not in our list
    return city && !base.includes(city) ? [city, ...base] : base;
  }, [state, city]);

  return (
    <>
      <SelectField
        label="State *"
        value={state}
        options={STATES}
        placeholder="Select state"
        disabled={disabled}
        onChange={(s) => onChange({ state: s, city: s === state ? city : '' })}
      />
      <SelectField
        label="City *"
        value={city}
        options={cities}
        placeholder={state ? 'Select city' : 'Select state first'}
        disabled={disabled || !state}
        onChange={(c) => onChange({ state, city: c })}
      />
    </>
  );
}