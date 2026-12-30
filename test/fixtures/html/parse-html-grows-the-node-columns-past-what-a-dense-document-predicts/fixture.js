"use strict";

/**
 * @returns {string} paragraphs holding more nodes than their length predicts
 */
module.exports.source = () => "<p>x".repeat(40000);
