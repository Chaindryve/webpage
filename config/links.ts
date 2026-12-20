export const STORE_LINKS = {
  appStore: process.env.NEXT_PUBLIC_APP_STORE_URL ?? "",
  googlePlay: process.env.NEXT_PUBLIC_GOOGLE_PLAY_URL ?? "",
} as const;
