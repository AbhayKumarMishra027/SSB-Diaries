import shared from "@ssb-diaries/config/eslint";
import nextVitals from "eslint-config-next/core-web-vitals";

const config = [...shared, ...nextVitals];

export default config;
