const os = require('os');

function getOSInfo() {
  const platform = os.platform();
  const arch = os.arch();
  const cpus = os.cpus().length;
  const totalMem = (os.totalmem() / 1024 / 1024 / 1024).toFixed(2);
  const freeMem = (os.freemem() / 1024 / 1024 / 1024).toFixed(2);
  const uptime = (os.uptime() / 3600).toFixed(2);

  console.log('╔════════════════════════════════════════╗');
  console.log('║        System Information              ║');
  console.log('╠════════════════════════════════════════╣');
  console.log(`║ Platform:    ${platform.padEnd(28)} ║`);
  console.log(`║ Architecture: ${arch.padEnd(27)} ║`);
  console.log(`║ CPU Cores:   ${cpus.toString().padEnd(28)} ║`);
  console.log(`║ Total Memory: ${totalMem} GB${' '.repeat(20)} ║`);
  console.log(`║ Free Memory:  ${freeMem} GB${' '.repeat(20)} ║`);
  console.log(`║ Uptime:      ${uptime} hours${' '.repeat(20)} ║`);
  console.log('╚════════════════════════════════════════╝');
}

getOSInfo();