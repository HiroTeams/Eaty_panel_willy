export function makeErrorMessage(error): string{
  var errorMsg = '';
  if (Array.isArray(error.error.message)) {
    errorMsg = error.error.message.join('\n');
  } else {
    errorMsg = error.error.message;
  }
  return errorMsg;
}
