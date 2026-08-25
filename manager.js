const { parseCommand } = require('./command-parser');
const { runTask1 } = require('../tasks/task1-gamer6/task1');
const command = process.argv.slice(2).join(' ').trim();
if (!command) { console.log('Usage: node manager/manager.js "your command"'); process.exit(1); }
const request = parseCommand(command);
async function main() {
  console.log('🧠 AUTOMATION MANAGER');
  console.log('Owner command:', command);
  console.log('Selected task:', request.task);
  let result = request.task === 'TASK_1' ? await runTask1(request) : {status:'WAITING', message:`${request.task} अभी prototype में connected नहीं है।`};
  console.log('\n📦 RESULT\n' + JSON.stringify(result, null, 2));
  console.log('\n👑 OWNER APPROVAL\nयह prototype automatic publish नहीं करता।');
}
main().catch(console.error);
