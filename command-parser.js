function parseCommand(command) {
  const text = command.toLowerCase();
  let task = 'UNKNOWN';
  if (text.includes('gta') || text.includes('gamer 6.0') || text.includes('gaming')) task = 'TASK_1';
  else if (text.includes('video') || text.includes('वीडियो') || text.includes('image to video')) task = 'TASK_2';
  else if (text.includes('api') || text.includes('github')) task = 'TASK_3';
  return { task, originalCommand: command, requiresApproval: true };
}
module.exports = { parseCommand };
