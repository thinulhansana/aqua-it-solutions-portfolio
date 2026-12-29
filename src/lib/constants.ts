export const STUDIO_NAME = "Aqua IT Solutions";
export const STUDIO_TAGLINE = "Custom Website Design, E-Commerce & 3D Web";
export const STUDIO_FOUNDER = "S.L.K Thinul Hansana";
export const STUDIO_LOCATION = "Sri Lanka";
export const STUDIO_PHONE_DISPLAY = "+94 78 819 4535";
export const STUDIO_PHONE_HREF = "tel:+94788194535";
export const STUDIO_EMAIL = "thinulhansana.business@gmail.com";
export const STUDIO_EMAIL_HREF = "mailto:thinulhansana.business@gmail.com";
export const STUDIO_WHATSAPP_BASE = "https://wa.me/94788194535";
export const STUDIO_WHATSAPP_URL = "https://wa.me/message/CYZRQDEHLIRZF1";
export const STUDIO_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://aquait.pages.dev";

export function buildStudioWhatsAppUrl(message: string): string {
  return `${STUDIO_WHATSAPP_BASE}?text=${encodeURIComponent(message)}`;
}

export const PORTFOLIO_LINKS = {
  partsStore: "https://aquapcparts.shop",
  portal3d: "https://aquapc3dportal.pages.dev",
  servicesLab: "https://aquapcsolutions.pages.dev",
} as const;
