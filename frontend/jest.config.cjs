module.exports = {
  testEnvironment: "jsdom",
  setupFilesAfterEnv: ["<rootDir>/src/setupTests.js"],
  moduleNameMapper: {
    "^(\\.{1,2}/)+apiConfig(\\.js)?$": "<rootDir>/src/__mocks__/apiConfig.js", // evita import.meta en Jest
    "\\.css$": "identity-obj-proxy",
  },
  testMatch: ["**/tests/**/*.test.[jt]s?(x)"],
  collectCoverageFrom: ["src/**/*.{js,jsx}", "!src/main.jsx", "!src/setupTests.js", "!src/__mocks__/**"],
};
