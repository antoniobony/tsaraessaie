import { AppWindow, Bot, Globe, LifeBuoy, Network, Palette, type LucideIcon } from "lucide-react";
import type { ServiceId } from "@/lib/i18n/dictionaries";

export type Service = {
  id: ServiceId;
  icon: LucideIcon;
};

/**
 * Offre de l'agence (ce ne sont pas des références clients).
 * Titres et descriptions : lib/i18n/dictionaries.ts → services.items, en français et en anglais.
 */
export const services: Service[] = [
  { id: "web", icon: Globe },
  { id: "sur-mesure", icon: AppWindow },
  { id: "api", icon: Network },
  { id: "ia", icon: Bot },
  { id: "design", icon: Palette },
  { id: "maintenance", icon: LifeBuoy },
];
