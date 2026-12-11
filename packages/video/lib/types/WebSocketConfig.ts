import { AudioRate } from '../enums/index.js';
import { SubscriptionMode } from '../enums/SubscriptionMode.js';
import { AudioTransport } from './AudioTransport.js';

/**
 * Configuration options for establishing a WebSocket connection.
 */
export type WebSocketConfig = {
  /**
   * The URI to connect to the WebSocket server.
   */
  uri: string;

  /**
   * An array of stream IDs to associate with the WebSocket connection.
   */
  streams?: string[];

  /**
   * Optional headers to include in the WebSocket request.
   */
  headers?: {
    [key: string]: string;
  };

  /**
   * The audio rate to be used for the WebSocket connection.
   */
  audioRate?: AudioRate;

  /**
   * Whether the WebSocket connection should be bidirectional. By default, this is false.
   */
  bidirectional?: boolean;

  /**
   * Configures how audio is serialized on the WebSocket wire.
   * By default, audio is sent as raw binary PCM 16-bit frames.
   */
  audioTransport?: AudioTransport;

  /**
   * Controls which session streams the WebSocket connection subscribes to. `selected` subscribes to the streams
   * array, `all` subscribes to every stream and ignores the streams array, and `none` subscribes to no streams.
   * With `selected`, a missing or empty streams array behaves like `none`. The `none` mode requires a
   * bidirectional connection. If omitted, the API uses the legacy streams-array behavior.
   * `selected` subscribes to the streams array, `all` subscribes to all streams,
   * and `none` subscribes to no streams. If omitted, the API uses the legacy
   * streams-array behavior.
   */
  subscriptionMode?: SubscriptionMode;
}
