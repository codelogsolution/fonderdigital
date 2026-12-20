import "server-only";
import { headers } from "next/headers";

const COUNTRY_DIAL_CODES: Record<string, string> = {
  IN: "+91",
  US: "+1",
  GB: "+44",
  AU: "+61",
  AE: "+971",
  SG: "+65",
  DE: "+49",
  FR: "+33",
  JP: "+81",
  CN: "+86",
  RU: "+7",
  BR: "+55",
  ZA: "+27",
  IT: "+39",
  ES: "+34",
  KR: "+82",
  ID: "+62",
  MY: "+60",
  PH: "+63",
  TH: "+66",
  VN: "+84",
  TR: "+90",
  PK: "+92",
  BD: "+880",
  LK: "+94",
  EG: "+20",
  NG: "+234",
  KE: "+254",
  MA: "+212",
  CH: "+41",
  AT: "+43",
  BE: "+32",
  NL: "+31",
  SE: "+46",
  NO: "+47",
  DK: "+45",
  FI: "+358",
  IE: "+353",
  PT: "+351",
  GR: "+30",
  PL: "+48",
  CZ: "+420",
  HU: "+36",
  RO: "+40",
  BG: "+359",
  HR: "+385",
  SI: "+386",
  SK: "+421",
  LT: "+370",
  LV: "+371",
  EE: "+372",
  LU: "+352",
  MT: "+356",
  CY: "+357",
  IS: "+354",
  IL: "+972",
  SA: "+966",
  KW: "+965",
  OM: "+968",
  BH: "+973",
  JO: "+962",
  LB: "+961",
  TN: "+216",
  DZ: "+213",
  LY: "+218",
};

export async function getRequestCountryCode(): Promise<string> {
  const requestHeaders = await headers();
  const country =
    requestHeaders.get("x-vercel-ip-country") ??
    requestHeaders.get("cf-ipcountry") ??
    requestHeaders.get("x-country-code") ??
    requestHeaders.get("x-appengine-country") ??
    "";

  return COUNTRY_DIAL_CODES[country.trim().toUpperCase()] ?? "+91";
}
