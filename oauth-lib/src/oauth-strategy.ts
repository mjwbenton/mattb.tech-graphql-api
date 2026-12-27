export interface OAuthStrategy {
  startAuthorization(): Promise<string>;
  handleAuthorized(query: unknown): Promise<void>;
  getAccessToken(): Promise<string>;
  /**
   * For OAuth 1.0a services, the access token secret is needed to sign
   * requests. Not available for OAuth 2.0 services.
   */
  getAccessTokenAndSecret?(): Promise<{
    accessToken: string;
    accessTokenSecret: string;
  }>;
}
