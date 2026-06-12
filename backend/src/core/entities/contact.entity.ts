export interface ContactEntity {
  firstName: string;
  lastName: string;
  title?: string;
  companyName?: string;
  sourceName?: string;
  email?: {
    primary: string;
    secondary?: string;
  };
  phone?: {
    primary: string;
    secondary?: string;
  };
  address?: {
    city?: string;
    stateProvince?: string;
    postalCode?: string;
    countryCode?: string;
  };
  isLead?: boolean;
  assigned?: { id: string };
  owner?: { id: string };
}