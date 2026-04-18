const { execSync, exec } = require('child_process');

// Raw shell primitive — any caller that forwards user input becomes a cmdi sink.
function shellExec(cmd) {
  return execSync(cmd).toString();
}

function shellExecAsync(cmd, cb) {
  exec(cmd, (err, stdout) => cb(err, stdout));
}

module.exports = { shellExec, shellExecAsync };
