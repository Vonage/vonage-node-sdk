import { ErrorMessage } from './ErrorMessage.js';
import { Message } from './Message.js';
import { SMSResponse } from './Responses/index.js';

/**
 * Interface representing an SMS response containing multiple messages, including errors.
 *
 * Omits the raw `messages` field of `SMSResponse` and includes additional properties for
 * message count and an array of messages, which can include both valid messages and error messages.
 */
export type SMSMessages = Omit<SMSResponse, 'messages'> & {
  /**
   * The count of messages included in the response.
   */
  messageCount: number;

  /**
   * An array of messages, which can include both valid messages and error messages.
   */
  messages: Array<Message & ErrorMessage>;
}
