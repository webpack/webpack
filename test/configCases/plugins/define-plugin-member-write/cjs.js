// A CommonJS module runs sloppy, where `undefined = value` was a silent no-op.
exports.save = function (namespaces) { process.env.DEBUG = namespaces; return namespaces; };
exports.saveSource = function () { return exports.save.toString(); };
