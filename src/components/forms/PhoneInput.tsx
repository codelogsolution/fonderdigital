"use client";

import React, { useState, useRef } from "react";
import { ChevronDown, Search } from "lucide-react";
import { cn } from "@/lib/utils";

export type CountryCode = {
  code: string;
  country: string;
  label: string;
  format?: string;
  nationalNumberLength?: number;
};

export const countryCodes: CountryCode[] = [
  {
    code: "+91",
    country: "IN",
    label: "India (+91)",
    format: "00000 00000",
    nationalNumberLength: 10,
  },
  {
    code: "+1",
    country: "US",
    label: "USA/Canada (+1)",
    format: "000 000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+44",
    country: "GB",
    label: "UK (+44)",
    format: "00000 00000",
    nationalNumberLength: 10,
  },
  {
    code: "+61",
    country: "AU",
    label: "Australia (+61)",
    format: "0000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+971",
    country: "AE",
    label: "UAE (+971)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+65",
    country: "SG",
    label: "Singapore (+65)",
    format: "0000 0000",
    nationalNumberLength: 8,
  },
  {
    code: "+49",
    country: "DE",
    label: "Germany (+49)",
    format: "000 0000000",
    nationalNumberLength: 11,
  },
  {
    code: "+33",
    country: "FR",
    label: "France (+33)",
    format: "0 ## ## ## ##",
    nationalNumberLength: 9,
  },
  {
    code: "+81",
    country: "JP",
    label: "Japan (+81)",
    format: "00 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+86",
    country: "CN",
    label: "China (+86)",
    format: "000 0000 0000",
    nationalNumberLength: 11,
  },
  {
    code: "+7",
    country: "RU",
    label: "Russia (+7)",
    format: "000 000 00 00",
    nationalNumberLength: 10,
  },
  {
    code: "+55",
    country: "BR",
    label: "Brazil (+55)",
    format: "000 0000 0000",
    nationalNumberLength: 11,
  },
  {
    code: "+27",
    country: "ZA",
    label: "South Africa (+27)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+39",
    country: "IT",
    label: "Italy (+39)",
    format: "000 000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+34",
    country: "ES",
    label: "Spain (+34)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+82",
    country: "KR",
    label: "South Korea (+82)",
    format: "00 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+62",
    country: "ID",
    label: "Indonesia (+62)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+60",
    country: "MY",
    label: "Malaysia (+60)",
    format: "00 0000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+63",
    country: "PH",
    label: "Philippines (+63)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+66",
    country: "TH",
    label: "Thailand (+66)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+84",
    country: "VN",
    label: "Vietnam (+84)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+90",
    country: "TR",
    label: "Turkey (+90)",
    format: "000 000 00 00",
    nationalNumberLength: 10,
  },
  {
    code: "+92",
    country: "PK",
    label: "Pakistan (+92)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+880",
    country: "BD",
    label: "Bangladesh (+880)",
    format: "00000 00000#",
    nationalNumberLength: 10,
  },
  {
    code: "+94",
    country: "LK",
    label: "Sri Lanka (+94)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+20",
    country: "EG",
    label: "Egypt (+20)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+234",
    country: "NG",
    label: "Nigeria (+234)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+254",
    country: "KE",
    label: "Kenya (+254)",
    format: "000 000000",
    nationalNumberLength: 9,
  },
  {
    code: "+212",
    country: "MA",
    label: "Morocco (+212)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+41",
    country: "CH",
    label: "Switzerland (+41)",
    format: "00 000 00 00",
    nationalNumberLength: 9,
  },
  {
    code: "+43",
    country: "AT",
    label: "Austria (+43)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+32",
    country: "BE",
    label: "Belgium (+32)",
    format: "00 000 00 00",
    nationalNumberLength: 9,
  },
  {
    code: "+31",
    country: "NL",
    label: "Netherlands (+31)",
    format: "00 0000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+46",
    country: "SE",
    label: "Sweden (+46)",
    format: "00 000 00 00",
    nationalNumberLength: 9,
  },
  {
    code: "+47",
    country: "NO",
    label: "Norway (+47)",
    format: "000 00 000",
    nationalNumberLength: 8,
  },
  {
    code: "+45",
    country: "DK",
    label: "Denmark (+45)",
    format: "00 00 00 00",
    nationalNumberLength: 8,
  },
  {
    code: "+358",
    country: "FI",
    label: "Finland (+358)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+353",
    country: "IE",
    label: "Ireland (+353)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+351",
    country: "PT",
    label: "Portugal (+351)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+30",
    country: "GR",
    label: "Greece (+30)",
    format: "000 0000 0000",
    nationalNumberLength: 10,
  },
  {
    code: "+48",
    country: "PL",
    label: "Poland (+48)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+420",
    country: "CZ",
    label: "Czech Republic (+420)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+36",
    country: "HU",
    label: "Hungary (+36)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+40",
    country: "RO",
    label: "Romania (+40)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+359",
    country: "BG",
    label: "Bulgaria (+359)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+385",
    country: "HR",
    label: "Croatia (+385)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+386",
    country: "SI",
    label: "Slovenia (+386)",
    format: "000 00000",
    nationalNumberLength: 8,
  },
  {
    code: "+421",
    country: "SK",
    label: "Slovakia (+421)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+370",
    country: "LT",
    label: "Lithuania (+370)",
    format: "000 000 000",
    nationalNumberLength: 8,
  },
  {
    code: "+371",
    country: "LV",
    label: "Latvia (+371)",
    format: "00000000",
    nationalNumberLength: 8,
  },
  {
    code: "+372",
    country: "EE",
    label: "Estonia (+372)",
    format: "0000 0000",
    nationalNumberLength: 7,
  },
  {
    code: "+352",
    country: "LU",
    label: "Luxembourg (+352)",
    format: "000 00000",
    nationalNumberLength: 9,
  },
  {
    code: "+356",
    country: "MT",
    label: "Malta (+356)",
    format: "0000 0000",
    nationalNumberLength: 8,
  },
  {
    code: "+357",
    country: "CY",
    label: "Cyprus (+357)",
    format: "0000 0000",
    nationalNumberLength: 8,
  },
  {
    code: "+354",
    country: "IS",
    label: "Iceland (+354)",
    format: "000 000 000",
    nationalNumberLength: 7,
  },
  {
    code: "+972",
    country: "IL",
    label: "Israel (+972)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+966",
    country: "SA",
    label: "Saudi Arabia (+966)",
    format: "00 000 0000",
    nationalNumberLength: 9,
  },
  {
    code: "+965",
    country: "KW",
    label: "Kuwait (+965)",
    format: "0000 0000",
    nationalNumberLength: 8,
  },
  {
    code: "+968",
    country: "OM",
    label: "Oman (+968)",
    format: "0000 0000",
    nationalNumberLength: 8,
  },
  {
    code: "+973",
    country: "BH",
    label: "Bahrain (+973)",
    format: "0000 0000",
    nationalNumberLength: 8,
  },
  {
    code: "+962",
    country: "JO",
    label: "Jordan (+962)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+961",
    country: "LB",
    label: "Lebanon (+961)",
    format: "000 000 000",
    nationalNumberLength: 8,
  },
  {
    code: "+216",
    country: "TN",
    label: "Tunisia (+216)",
    format: "00 000 000",
    nationalNumberLength: 8,
  },
  {
    code: "+213",
    country: "DZ",
    label: "Algeria (+213)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
  {
    code: "+218",
    country: "LY",
    label: "Libya (+218)",
    format: "000 000 000",
    nationalNumberLength: 9,
  },
].sort((a, b) => a.label.localeCompare(b.label));

interface PhoneInputProps {
  id: string;
  value: string;
  /** Parent receives the full value as "<code> <number>" (e.g. "+91 9876543210"). */
  onChange: (value: string) => void;
  /** Extra classes for the outer wrapper. */
  className?: string;
  /** Override the default country-code button look (e.g. to match ContactForm h-12 style). */
  buttonClassName?: string;
  /** Override the default number input look. */
  inputClassName?: string;
  placeholder?: string;
  disabled?: boolean;
  defaultCountryCode?: string;
}

export function PhoneInput({
  id,
  value,
  onChange,
  className,
  buttonClassName,
  inputClassName,
  placeholder: customPlaceholder,
  disabled = false,
  defaultCountryCode,
}: PhoneInputProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Derive code + national number from the value on every render — no
  // internal state to drift out of sync (value format: "+91 9876543210"
  // or legacy "+91" / bare "9876543210").
  const sortedCodes = [...countryCodes].sort(
    (a, b) => b.code.length - a.code.length,
  );
  const match = value
    ? sortedCodes.find(
        (c) => value.startsWith(c.code + " ") || value === c.code,
      )
    : undefined;
  const selectedCode = match?.code ?? defaultCountryCode ?? "+91";

  // Strip the code prefix and any accidentally duplicated code inside the
  // remainder so the number field only holds the national number.
  const rawNumber = match ? value.slice(match.code.length).trim() : value;
  const phoneNumber = rawNumber.replace(
    new RegExp(`^(?:\\+${selectedCode.slice(1)})\\s*`),
    "",
  );

  // Placeholder follows the selected country's number format
  const currentCountry =
    countryCodes.find((c) => c.code === selectedCode) || countryCodes[0];
  const placeholder =
    customPlaceholder ?? currentCountry?.format ?? "98765 43210";

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^\d\s-]/g, "");
    onChange(`${selectedCode} ${val}`.trim());
  };

  const handleCodeSelect = (code: string) => {
    setIsOpen(false);
    setSearchQuery("");
    onChange(`${code} ${phoneNumber}`.trim());
  };

  // Filter country codes based on search query inside dropdown
  const filteredCountries = countryCodes.filter(
    (c) =>
      c.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.code.includes(searchQuery),
  );

  return (
    <div className={cn("relative flex items-stretch", className)}>
      {/* Country Code Selection Button */}
      <div className="relative">
        <button
          type="button"
          onClick={() => {
            if (!disabled) {
              setIsOpen(!isOpen);
              setTimeout(() => searchInputRef.current?.focus(), 50);
            }
          }}
          className={cn(
            buttonClassName ||
              "flex h-11 items-center gap-1.5 rounded-l-xl border border-r-0 border-border-subtle bg-white/70 px-3.5 text-sm font-semibold transition-colors focus:outline-none hover:bg-surface",
            disabled && "cursor-not-allowed opacity-60",
          )}
        >
          <span>{selectedCode}</span>
          <ChevronDown
            className={cn(
              "h-3.5 w-3.5 text-muted transition-transform",
              isOpen && "rotate-180",
            )}
          />
        </button>

        {isOpen && (
          <>
            <div
              className="fixed inset-0 z-40"
              onClick={() => {
                setIsOpen(false);
                setSearchQuery("");
              }}
            />
            <div className="absolute left-0 top-full z-50 mt-1 w-72 rounded-2xl border border-border-subtle bg-white p-2 shadow-2xl">
              {/* Search filter inside dropdown */}
              <div className="relative mb-2 px-1 pt-1">
                <Search className="absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" />
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="Search country or code..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-full rounded-lg border border-border-subtle bg-surface/50 pl-9 pr-3 text-xs text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
                />
              </div>

              {/* Scroller list */}
              <div className="max-h-56 overflow-y-auto scrollbar-thin">
                {filteredCountries.length === 0 ? (
                  <p className="py-4 text-center text-xs text-muted">
                    No country found
                  </p>
                ) : (
                  filteredCountries.map((c) => (
                    <button
                      key={`${c.country}-${c.code}`}
                      type="button"
                      onClick={() => handleCodeSelect(c.code)}
                      className={cn(
                        "flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs font-medium transition-colors hover:bg-primary-soft",
                        selectedCode === c.code &&
                          "bg-primary-soft font-bold text-primary",
                      )}
                    >
                      <span>{c.label}</span>
                      {selectedCode === c.code && (
                        <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          </>
        )}
      </div>

      {/* Phone Number Input */}
      <input
        id={id}
        type="tel"
        disabled={disabled}
        className={cn(
          inputClassName ||
            "h-11 w-full rounded-r-xl border border-border-subtle bg-white/70 px-3.5 text-sm text-foreground placeholder:text-muted/60 transition-colors focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary/50",
          disabled && "cursor-not-allowed opacity-60",
        )}
        value={phoneNumber}
        onChange={handlePhoneChange}
        placeholder={placeholder}
        autoComplete="tel"
      />
    </div>
  );
}
