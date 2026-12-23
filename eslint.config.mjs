import next from "eslint-config-next/core-web-vitals";

const config = [{ ignores: [".next/", "next-env.d.ts"] }, ...next, {
  // Theme, saved chat and URL hash exist only in the browser, so they are read in an effect after hydration on purpose.
  rules: { "react-hooks/set-state-in-effect": "off" },
}];
export default config;
