"use client";

// A 24-hour time picker: an hour list (00–23) and a minutes list, the same on every phone and browser
// (the native time input shows AM/PM in some). value is "HH:MM" or ""; onChange gets the new string.
// `step`: minutes between choices (default 5); a saved time off the step stays as a choice.
// `allowEmpty` (default: when not required) adds "—" to the hours, which clears the time.

const pad = (n: number) => String(n).padStart(2, "0");
const HOURS = Array.from({ length: 24 }, (_, i) => pad(i));

type Props = {
  value: string;
  onChange: (value: string) => void;
  step?: number;
  required?: boolean;
  allowEmpty?: boolean;
  /** Goes on the hour list, so a <label htmlFor> points at it (and names it, instead of "Ora"). */
  id?: string;
};

export default function TimeSelect({ value, onChange, step = 5, required, allowEmpty = !required, id }: Props) {
  const [h = "", m = ""] = /^\d{2}:\d{2}/.test(value) ? value.split(":") : [];
  const minutes = Array.from({ length: Math.ceil(60 / step) }, (_, i) => pad(i * step));
  if (m && !minutes.includes(m)) {
    minutes.push(m);
    minutes.sort();
  }
  const field = "admin-input min-w-0 flex-1 px-2 sm:px-2 disabled:opacity-50";
  return (
    <div className="flex items-center gap-1">
      <select
        id={id}
        className={field}
        aria-label={id ? undefined : "Ora"}
        required={required}
        value={h}
        onChange={(e) => onChange(e.target.value ? `${e.target.value}:${m || "00"}` : "")}
      >
        {(allowEmpty || !h) && <option value="">—</option>}
        {HOURS.map((x) => (
          <option key={x} value={x}>
            {x}
          </option>
        ))}
      </select>
      <span aria-hidden="true" className="font-semibold text-gray-500">:</span>
      <select
        className={field}
        aria-label="Minute"
        disabled={!h}
        value={m}
        onChange={(e) => onChange(`${h}:${e.target.value}`)}
      >
        {!m && <option value="">—</option>}
        {minutes.map((x) => (
          <option key={x} value={x}>
            {x}
          </option>
        ))}
      </select>
    </div>
  );
}
