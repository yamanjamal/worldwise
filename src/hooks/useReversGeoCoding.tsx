import { useEffect, useState } from "react";

export interface ReverseGeoCodeData {
  latitude: number;
  lookupSource: string;
  longitude: number;
  localityLanguageRequested: string;
  continent: string;
  continentCode: string;
  countryName: string;
  countryCode: string;
  principalSubdivision: string;
  principalSubdivisionCode: string;
  city: string;
  locality: string;
  postcode: string;
  plusCode: string;
  localityInfo: LocalityInfo;
}

export interface LocalityInfo {
  administrative: Administrative[];
  informative: Informative[];
}

export interface Administrative {
  name: string;
  description: string;
  isoName?: string;
  order: number;
  adminLevel: number;
  isoCode?: string;
  wikidataId: string;
  geonameId: number;
}

export interface Informative {
  name: string;
  description: string;
  isoName?: string;
  order: number;
  isoCode?: string;
  wikidataId?: string;
  geonameId?: number;
}

interface Props {
  lat?: number;
  lng?: number;
}

const BASE_URL = "https://api.bigdatacloud.net/data/reverse-geocode-client";

export default function useReverseGeocoding({ lat, lng }: Props) {
  const [isLoading, setIsLoading] = useState(false);
  const [selectedCity, setSelectedCity] = useState<
    ReverseGeoCodeData | undefined
  >();

  useEffect(() => {
    async function getCities() {
      if (lat && lng) {
        try {
          setIsLoading(true);
          const res = await fetch(
            `${BASE_URL}?latitude=${lat}&longitude=${lng}`
          );
          const data = (await res.json()) as ReverseGeoCodeData;
          setSelectedCity(data);
        } catch (error) {
          console.error("Error loading data");
        } finally {
          setIsLoading(false);
        }
      }
    }
    void getCities();
  }, [lat, lng]);

  return { selectedCity, isLoading };
}
