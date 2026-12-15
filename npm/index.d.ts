declare module '@apiverve/iplookup' {
  export interface iplookupOptions {
    api_key: string;
    secure?: boolean;
  }

  /**
   * Describes fields the current plan does not unlock. Locked fields arrive as null
   * in `data`; `locked_fields` names them, using dot paths for nested fields.
   * Absent when the plan unlocks everything.
   */
  export interface PremiumInfo {
    message: string;
    upgrade_url: string;
    locked_fields: string[];
  }

  export interface iplookupResponse {
    status: string;
    error: string | null;
    data: IPLookupData;
    code?: number;
    premium?: PremiumInfo;
  }


  interface IPLookupData {
      ip:             null | string;
      country:        null | string;
      countryName:    null | string;
      region:         null | string;
      regionName:     null | string;
      city:           null | string;
      continent:      null | string;
      continentName:  null | string;
      timezone:       null | string;
      coordinates:    (number | null)[];
      postalCode:     null | string;
      accuracyRadius: number | null;
      isEU:           boolean | null;
      asn:            null | string;
      asnName:        null | string;
      ipVersion:      number | null;
      isPublic:       boolean | null;
      reservedType:   null;
      countryCode3:   null | string;
      capital:        null | string;
      callingCode:    null | string;
      currency:       Currency;
      languages:      (null | string)[];
      flag:           null | string;
      tld:            null | string;
      utcOffset:      null | string;
      localTime:      Date | null;
      isDst:          boolean | null;
      hostname:       null | string;
      isCDNEdge:      boolean | null;
      cdnProvider:    null;
      cdnNote:        null;
  }
  
  interface Currency {
      code:   null | string;
      name:   null | string;
      symbol: null | string;
  }

  export default class iplookupWrapper {
    constructor(options: iplookupOptions);

    execute(callback: (error: any, data: iplookupResponse | null) => void): Promise<iplookupResponse>;
    execute(query: Record<string, any>, callback: (error: any, data: iplookupResponse | null) => void): Promise<iplookupResponse>;
    execute(query?: Record<string, any>): Promise<iplookupResponse>;
  }
}
