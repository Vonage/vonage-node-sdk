import path from 'node:path';
// eslint-disable-next-line n/no-extraneous-import
import ts from 'typescript';
import { SMSMessages } from '../lib/types/index.js';
import { SMSStatus } from '../lib/enums/index.js';

const response = {
  'message-count': 2,
  messageCount: 2,
  messages: [
    {
      to: '14152739164',
      'message-id': '0A00000000000000',
      status: SMSStatus.SUCCESS,
      'remaining-balance': '1.00',
      'message-price': '0.01',
      network: '123456',
    },
    {
      status: SMSStatus.THROTTLED,
      errorText: 'Too many requests',
    },
  ],
} as unknown as SMSMessages;

test('SMSMessages exposes errorText on response messages', () => {
  const failedMessageError = response.messages.find(
    message => message.status !== '0',
  )?.errorText;

  const errorTexts: Array<string | undefined> = [];
  response.messages.forEach(message => {
    errorTexts.push(message.errorText);
  });

  const firstMessageError = response.messages[0]?.errorText;

  expect(failedMessageError).toBe('Too many requests');
  expect(errorTexts).toEqual([undefined, 'Too many requests']);
  expect(firstMessageError).toBeUndefined();
});

test('SMSMessages type exposes errorText under TypeScript type checking', () => {
  const fixturePath = path.join(
    process.cwd(),
    'packages/sms/__tests__/smsMessagesTypeFixture.ts',
  );
  const fixtureSource = `
import { SMSMessages } from '../lib/types/index.js';

declare const response: SMSMessages;

const failedError = response.messages.find(message => message.status !== '0')?.errorText;
response.messages.forEach(message => { void message.errorText; });
const firstError = response.messages[0]?.errorText;

void failedError;
void firstError;
`;

  const options: ts.CompilerOptions = {
    strict: true,
    noEmit: true,
    module: ts.ModuleKind.NodeNext,
    moduleResolution: ts.ModuleResolutionKind.NodeNext,
    target: ts.ScriptTarget.ES2022,
    skipLibCheck: true,
  };

  const baseHost = ts.createCompilerHost(options);
  const host: ts.CompilerHost = {
    ...baseHost,
    fileExists: fileName =>
      fileName === fixturePath || baseHost.fileExists(fileName),
    getSourceFile: (fileName, languageVersion, onError, shouldCreateNewSourceFile) =>
      fileName === fixturePath
        ? ts.createSourceFile(fileName, fixtureSource, languageVersion, true)
        : baseHost.getSourceFile(
          fileName,
          languageVersion,
          onError,
          shouldCreateNewSourceFile,
        ),
  };

  const program = ts.createProgram([fixturePath], options, host);
  const diagnostics = ts
    .getPreEmitDiagnostics(program)
    .filter(diagnostic => diagnostic.file?.fileName === fixturePath)
    .map(diagnostic => ts.flattenDiagnosticMessageText(diagnostic.messageText, '\n'));

  expect(diagnostics).toEqual([]);
});
