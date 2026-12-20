exports.log = [];
/** @returns {boolean} true after recording the request */
exports.record = () => { exports.log.push("side"); return true; };
