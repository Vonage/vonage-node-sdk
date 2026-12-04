/**
 * Enum representing which session streams a WebSocket connection subscribes to.
 */
export enum SubscriptionMode {
  /**
   * Subscribe only to the streams listed in the WebSocket configuration.
   */
  SELECTED = 'selected',

  /**
   * Subscribe to all streams in the session.
   */
  ALL = 'all',

  /**
   * Do not subscribe to any streams in the session.
   */
  NONE = 'none',
}
