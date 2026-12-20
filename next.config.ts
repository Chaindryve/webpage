import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { BUSINESS } from "./config/business";

export default function nextConfig(phase: string): NextConfig {
  if (
    phase === PHASE_PRODUCTION_BUILD ||
    process.env.npm_lifecycle_event === "build" ||
    process.argv.includes("build")
  ) {
    const placeholderField = Object.entries(BUSINESS).find(([, value]) =>
      value.includes("["),
    );

    if (placeholderField) {
      throw new Error(
        `Set a real value for BUSINESS.${placeholderField[0]} before building for production.`,
      );
    }
  }

  return {
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
      rules: {
        "*.css": {
          loaders: ["@tailwindcss/turbopack"],
          as: "*.css",
        },
      },
    },
  };
}
