export interface ContactConfig {
  brandName: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  /**
   * Leave empty ("") while phone line is not yet active.
   * Once a valid number is added (e.g. "+919876543210"),
   * the top-right call button automatically triggers direct calling (tel:).
   */
  phone: string;
  /**
   * Pending social/contact fields — leave empty ("") until ready to publish.
   */
  facebook: string;
  twitter: string;
  yahoo: string;
}

export const CONTACT_CONFIG: ContactConfig = {
  brandName: "Globex updates",
  email: "Globexupdates@gmail.com",
  instagramHandle: "globexupdates",
  instagramUrl: "https://www.instagram.com/globexupdates",
  phone: "",
  facebook: "",
  twitter: "",
  yahoo: "",
};
