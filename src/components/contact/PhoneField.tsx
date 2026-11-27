"use client";

import React, { useEffect, useMemo, useState, useSyncExternalStore } from "react";
import { LuChevronDown } from "react-icons/lu";
import { labelClass } from "./formStyles";
import {
  DEFAULT_COUNTRY,
  dialCode,
  getCountryOptions,
  guessCountry,
  isValidPhone,
  splitInternational,
} from "./phone";

export interface PhoneValue {
  /** ISO region code of the selected country code, e.g. "SG". */
  country: string;
  /** The number as typed, without the country code. */
  number: string;
}

export const emptyPhone: PhoneValue = { country: DEFAULT_COUNTRY, number: "" };

/** Empty is fine here (use `required` for mandatory fields); a filled-in number must be valid. */
/** False while server rendering and hydrating, true afterwards (no effect + setState needed). */
const noopSubscribe = () => () => {};
const useIsClient = () => useSyncExternalStore(noopSubscribe, () => true, () => false);

export const isPhoneInvalid = ({ country, number }: PhoneValue) =>
  number.trim() !== "" && !isValidPhone(number, country);

interface PhoneFieldProps {
  id: string;
  label: string;
  required?: boolean;
  /** How the required marker is written next to the label (forms differ: "Name*" vs "Name *"). */
  requiredMark?: string;
  value: PhoneValue;
  onChange: (value: PhoneValue) => void;
  placeholder?: string;
  /** Accessible name of the country code picker. */
  countryLabel: string;
  invalidMessage: string;
  /** Bump this (e.g. on a failed submit) to show the error for an invalid number right away. */
  validateSignal?: number;
  locale: string;
}

/**
 * A phone number input with a country code picker in front of it, one control. The error shows
 * when the field loses focus or the form is submitted, and clears as soon as the number is fixed.
 */
export default function PhoneField({
  id,
  label,
  required,
  requiredMark = " *",
  value,
  onChange,
  placeholder,
  countryLabel,
  invalidMessage,
  validateSignal = 0,
  locale,
}: PhoneFieldProps) {
  const [showError, setShowError] = useState(false);

  // Country names come from the browser (Intl), which can word them differently from the server,
  // so the full list is built only on the client; until then the select holds just the current code.
  const isClient = useIsClient();
  const countries = useMemo(() => (isClient ? getCountryOptions(locale) : null), [isClient, locale]);

  // Starts as the default (same on server and client), then guesses the visitor's country once.
  useEffect(() => {
    if (!value.number) onChange({ ...value, country: guessCountry() });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- once, on mount
  }, []);

  // A failed submit bumps validateSignal: show the error now if the number is invalid.
  const [seenSignal, setSeenSignal] = useState(validateSignal);
  if (validateSignal !== seenSignal) {
    setSeenSignal(validateSignal);
    setShowError(isPhoneInvalid(value));
  }

  const change = (next: PhoneValue) => {
    onChange(next);
    if (showError && !isPhoneInvalid(next)) setShowError(false);
  };

  const errorId = `${id}-error`;

  return (
    <div>
      <label htmlFor={id} className={labelClass}>
        {label}
        {required && requiredMark}
      </label>

      {/* Kept left-to-right in every language: "+65 8834 8223" never flips. */}
      <div
        dir="ltr"
        className={`flex h-12 rounded-xl border bg-white transition-all focus-within:ring-1 ${
          showError
            ? "border-[#D64545] focus-within:ring-[#D64545]"
            : "border-[#DCE4DF] focus-within:border-[#00B050] focus-within:ring-[#00B050]"
        }`}
      >
        {/* Native select for keyboard, screen reader and mobile support; the visible label
            shows just "SG +65" while the open list shows full country names. */}
        <div className="relative shrink-0 border-e border-[#DCE4DF]">
          <span aria-hidden="true" className="flex h-full items-center gap-1.5 ps-4 pe-3 text-[14px] text-[#18251E]">
            <span className="text-[11px] font-mono text-[#5D6B62]">{value.country}</span>
            <span>+{dialCode(value.country)}</span>
            <LuChevronDown className="w-3.5 h-3.5 text-[#78887F]" />
          </span>
          <select
            aria-label={`${label}: ${countryLabel}`}
            value={value.country}
            onChange={(e) => change({ ...value, country: e.target.value })}
            className="absolute inset-0 w-full opacity-0 cursor-pointer"
          >
            {countries ? (
              <>
                {countries.pinned.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} (+{c.dial})
                  </option>
                ))}
                <option disabled>──────────</option>
                {countries.rest.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.name} (+{c.dial})
                  </option>
                ))}
              </>
            ) : (
              <option value={value.country}>
                {value.country} (+{dialCode(value.country)})
              </option>
            )}
          </select>
        </div>

        <input
          id={id}
          type="tel"
          inputMode="tel"
          required={required}
          autoComplete="tel-national"
          value={value.number}
          onChange={(e) => {
            // A pasted or typed "+91 ..." picks the country and keeps the rest.
            const international = splitInternational(e.target.value, value.country);
            change(
              international
                ? { country: international.country, number: international.rest }
                : { ...value, number: e.target.value }
            );
          }}
          onBlur={() => setShowError(isPhoneInvalid(value))}
          placeholder={placeholder}
          aria-invalid={showError}
          aria-describedby={showError ? errorId : undefined}
          className="flex-1 min-w-0 h-full px-4 rounded-e-xl bg-transparent focus:outline-none text-[14px] text-[#18251E] placeholder:text-[#8A978F]"
        />
      </div>

      {/* Space is always reserved, so the error never pushes the Submit button away mid-click
          (blur fires on mousedown, before the click lands). */}
      <p id={errorId} aria-live="polite" className="mt-2 min-h-[19px] text-[12.5px] leading-[19px] text-[#C23B3B]">
        {showError ? invalidMessage : ""}
      </p>
    </div>
  );
}
