const DEFAULT_BROADCAST_NAME = 'Name of Broadcast';

// Returns the first thing missing from the form, or null when it can be sent.
export function validateBroadcast({ broadcastName, recipient, selectedTID, fromName }) {
  if (!broadcastName || broadcastName.trim() === '' || broadcastName === DEFAULT_BROADCAST_NAME) {
    return 'Give the broadcast a name.';
  }
  if (!fromName || fromName.trim() === '') {
    return 'Fill in the From email.';
  }
  if (!recipient) {
    return 'Choose who should receive this broadcast.';
  }
  if (!selectedTID) {
    return 'Choose a template on the Content step.';
  }
  return null;
}
