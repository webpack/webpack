for (const run of [exports.named, exports.direct, exports.argument]) {
  try { run(); } catch (error) { console.log(error instanceof TypeError); }
}
