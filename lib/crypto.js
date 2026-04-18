const crypto = require('crypto');

function md5Hash(value) {
  return crypto.createHash('md5').update(value).digest('hex');
}

function sha1Hash(value) {
  return crypto.createHash('sha1').update(value).digest('hex');
}

module.exports = { md5Hash, sha1Hash };
