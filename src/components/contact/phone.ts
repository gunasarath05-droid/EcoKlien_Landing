// Phone numbers for the contact page forms: a country code picker plus a number check.

/** ISO 3166 region code -> international dialling code (ITU E.164). */
const DIAL_CODES: Record<string, string> = {
  AF: "93", AX: "358", AL: "355", DZ: "213", AS: "1", AD: "376", AO: "244", AI: "1", AG: "1", AR: "54",
  AM: "374", AW: "297", AU: "61", AT: "43", AZ: "994", BS: "1", BH: "973", BD: "880", BB: "1", BY: "375",
  BE: "32", BZ: "501", BJ: "229", BM: "1", BT: "975", BO: "591", BA: "387", BW: "267", BR: "55", IO: "246",
  VG: "1", BN: "673", BG: "359", BF: "226", BI: "257", KH: "855", CM: "237", CA: "1", CV: "238", KY: "1",
  CF: "236", TD: "235", CL: "56", CN: "86", CO: "57", KM: "269", CG: "242", CD: "243", CK: "682", CR: "506",
  CI: "225", HR: "385", CU: "53", CW: "599", CY: "357", CZ: "420", DK: "45", DJ: "253", DM: "1", DO: "1",
  EC: "593", EG: "20", SV: "503", GQ: "240", ER: "291", EE: "372", SZ: "268", ET: "251", FK: "500", FO: "298",
  FJ: "679", FI: "358", FR: "33", GF: "594", PF: "689", GA: "241", GM: "220", GE: "995", DE: "49", GH: "233",
  GI: "350", GR: "30", GL: "299", GD: "1", GP: "590", GU: "1", GT: "502", GG: "44", GN: "224", GW: "245",
  GY: "592", HT: "509", HN: "504", HK: "852", HU: "36", IS: "354", IN: "91", ID: "62", IR: "98", IQ: "964",
  IE: "353", IM: "44", IL: "972", IT: "39", JM: "1", JP: "81", JE: "44", JO: "962", KZ: "7", KE: "254",
  KI: "686", XK: "383", KW: "965", KG: "996", LA: "856", LV: "371", LB: "961", LS: "266", LR: "231", LY: "218",
  LI: "423", LT: "370", LU: "352", MO: "853", MG: "261", MW: "265", MY: "60", MV: "960", ML: "223", MT: "356",
  MH: "692", MQ: "596", MR: "222", MU: "230", YT: "262", MX: "52", FM: "691", MD: "373", MC: "377", MN: "976",
  ME: "382", MS: "1", MA: "212", MZ: "258", MM: "95", NA: "264", NR: "674", NP: "977", NL: "31", NC: "687",
  NZ: "64", NI: "505", NE: "227", NG: "234", NU: "683", KP: "850", MK: "389", MP: "1", NO: "47", OM: "968",
  PK: "92", PW: "680", PS: "970", PA: "507", PG: "675", PY: "595", PE: "51", PH: "63", PL: "48", PT: "351",
  PR: "1", QA: "974", RE: "262", RO: "40", RU: "7", RW: "250", BL: "590", SH: "290", KN: "1", LC: "1",
  MF: "590", PM: "508", VC: "1", WS: "685", SM: "378", ST: "239", SA: "966", SN: "221", RS: "381", SC: "248",
  SL: "232", SG: "65", SX: "1", SK: "421", SI: "386", SB: "677", SO: "252", ZA: "27", KR: "82", SS: "211",
  ES: "34", LK: "94", SD: "249", SR: "597", SE: "46", CH: "41", SY: "963", TW: "886", TJ: "992", TZ: "255",
  TH: "66", TL: "670", TG: "228", TK: "690", TO: "676", TT: "1", TN: "216", TR: "90", TM: "993", TC: "1",
  TV: "688", UG: "256", UA: "380", AE: "971", GB: "44", US: "1", UY: "598", UZ: "998", VU: "678", VA: "39",
  VE: "58", VN: "84", VI: "1", WF: "681", YE: "967", ZM: "260", ZW: "263",
};

/** Which country a pasted "+<code>" number switches to when several share the code. */
const MAIN_COUNTRY_FOR_CODE: Record<string, string> = {
  "1": "US", "7": "RU", "44": "GB", "358": "FI", "590": "GP", "262": "RE", "39": "IT", "599": "CW",
};

/**
 * Digits in the national number (after the country code, without a leading 0) for the markets
 * ECOKlien mostly hears from. Other countries fall back to a general range.
 */
const NATIONAL_LENGTH: Record<string, [number, number]> = {
  SG: [8, 8], IN: [10, 10], MY: [9, 10], AE: [8, 9], SA: [8, 9], QA: [8, 8], OM: [8, 8], KW: [8, 8],
  BH: [8, 8], LK: [9, 9], BD: [10, 10], PK: [10, 10], NP: [7, 10], TH: [8, 9], PH: [8, 10], ID: [8, 12],
  VN: [9, 10], CN: [10, 11], JP: [9, 10], KR: [8, 10], AU: [9, 9], NZ: [8, 10], GB: [9, 10], FR: [9, 9],
  US: [10, 10], CA: [10, 10],
};

/** Countries that keep a leading 0 in international format (Italy and its neighbours). */
const KEEPS_LEADING_ZERO = new Set(["IT", "SM", "VA"]);

/** Countries pinned to the top of the list. */
export const PINNED_COUNTRIES = ["SG", "IN"];
export const DEFAULT_COUNTRY = "SG";

export const dialCode = (country: string) => DIAL_CODES[country] ?? "";

/** Every country, named in the page language, sorted by name, with the pinned ones first. */
export function getCountryOptions(locale: string) {
  let names: Intl.DisplayNames | undefined;
  try {
    names = new Intl.DisplayNames([locale], { type: "region" });
  } catch {
    names = undefined;
  }
  const all = Object.keys(DIAL_CODES).map((code) => ({
    code,
    dial: DIAL_CODES[code],
    name: names?.of(code) ?? code,
  }));
  const pinned = PINNED_COUNTRIES.map((code) => all.find((c) => c.code === code)!);
  const rest = all
    .filter((c) => !PINNED_COUNTRIES.includes(c.code))
    .sort((a, b) => a.name.localeCompare(b.name, locale));
  return { pinned, rest };
}

/** A sensible first guess at the visitor's country, from their time zone or browser language. */
export function guessCountry(): string {
  const zones: Record<string, string> = {
    "Asia/Kolkata": "IN", "Asia/Calcutta": "IN", "Asia/Singapore": "SG", "Asia/Kuala_Lumpur": "MY",
    "Asia/Dubai": "AE", "Asia/Kathmandu": "NP", "Asia/Colombo": "LK", "Asia/Dhaka": "BD",
    "Asia/Karachi": "PK", "Asia/Bangkok": "TH", "Asia/Jakarta": "ID", "Asia/Manila": "PH",
    "Asia/Riyadh": "SA", "Asia/Qatar": "QA", "Europe/London": "GB",
  };
  try {
    const zone = zones[Intl.DateTimeFormat().resolvedOptions().timeZone];
    if (zone) return zone;
    for (const lang of navigator.languages ?? []) {
      const region = lang.split("-")[1]?.toUpperCase();
      if (region && DIAL_CODES[region]) return region;
    }
  } catch {
    // fall through to the default
  }
  return DEFAULT_COUNTRY;
}

/** National number digits, without the trunk "0" people often type (07..., 098...). */
function nationalDigits(value: string, country: string) {
  const digits = value.replace(/\D/g, "");
  return KEEPS_LEADING_ZERO.has(country) ? digits : digits.replace(/^0/, "");
}

/** True when the number (typed without its country code) is a plausible number for the country. */
export function isValidPhone(value: string, country: string): boolean {
  if (!/^[\d\s().-]+$/.test(value.trim())) return false;
  const length = nationalDigits(value, country).length;
  const [min, max] = NATIONAL_LENGTH[country] ?? [4, 15 - dialCode(country).length];
  return length >= min && length <= max;
}

/** The number in international E.164 form, e.g. "+6588348223", ready to send to the backend. */
export function toInternational(value: string, country: string) {
  return `+${dialCode(country)}${nationalDigits(value, country)}`;
}

/**
 * If someone types or pastes a full international number ("+91 98...", "0091 98..."), work out the
 * country from its code and return the rest of the number. Returns null for a plain national number.
 */
export function splitInternational(value: string, current: string): { country: string; rest: string } | null {
  const match = value.trim().match(/^(?:\+|00)\s*([\d\s().-]*)$/);
  if (!match) return null;
  const digits = match[1].replace(/\D/g, "");
  for (let len = 3; len >= 1; len--) {
    const code = digits.slice(0, len);
    if (!code) continue;
    const country =
      dialCode(current) === code
        ? current
        : MAIN_COUNTRY_FOR_CODE[code] ?? Object.keys(DIAL_CODES).find((c) => DIAL_CODES[c] === code);
    if (country) return { country, rest: digits.slice(len) };
  }
  return null;
}
