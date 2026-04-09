export const oidcConfig = {
  enabled: process.env.OIDC_ENABLED === "true",
  clientId: process.env.OIDC_CLIENT_ID,
  clientSecret: process.env.OIDC_CLIENT_SECRET,
  issuer: process.env.OIDC_ISSUER,
  redirectUri: process.env.OIDC_REDIRECT_URI
};
