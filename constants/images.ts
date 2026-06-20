/**
 * Centralized image imports.
 *
 * All app images are imported and exported here.
 * Use `images.xxx` in screens and components — never require() directly.
 *
 * Usage:
 *   import { images } from "@/constants/images";
 *   <Image source={images.mascotWelcome} />
 */

import mascotWelcome from "@/assets/images/mascot-welcome.png";
import mascotAuth from "@/assets/images/mascot-auth.png";
import mascotLogo from "@/assets/images/moscot-logo.png";
import earth from "@/assets/images/earth.png";
import palace from "@/assets/images/palace.png";
import treasure from "@/assets/images/treasure.png";
import streakFire from "@/assets/images/streak-fire.png";
import icon from "@/assets/images/icon.png";
import splashIcon from "@/assets/images/splash-icon.png";

export const images = {
  mascotWelcome,
  mascotAuth,
  mascotLogo,
  earth,
  palace,
  treasure,
  streakFire,
  icon,
  splashIcon,
} as const;
