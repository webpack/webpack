"use strict";

// Rules writing one property more often than a bounded list of writes would
// hold, where the last write still leaves the first one dead.
const { repeat } = require("../_shared/record");

/**
 * @param {string} property a property
 * @param {string=} end what each declaration carries after its value
 * @returns {string} forty writes of it no later one can be ranked against
 */
const unread = (property, end = "") =>
	repeat(40, (i) => `${property}:unread${i}(1)${end};`);

/**
 * @returns {string} the stylesheet the test reads
 */
const source = () =>
	[
		`.same-unit{width:10px;${unread("width")}width:20px}`,
		`.other-unit{width:10rem;${unread("width")}width:20px}`,
		`.negative{width:10px;${unread("width")}width:-20px}`,
		`.negative-margin{text-indent:10px;${unread("text-indent")}text-indent:-20px}`,
		`.hex{color:#123456;${unread("color")}color:#654321}`,
		`.hex-alpha{color:#12345678;${unread("color")}color:#87654321}`,
		`.name{color:#123456;color:red;${unread("color")}color:tan}`,
		`.inherit{width:10px;${unread("width")}width:inherit}`,
		`.important-first{width:10px!important;${unread("width")}width:20px}`,
		`.important-last{width:10px!important;width:1px;${unread("width")}width:20px!important}`,
		`.longhand{margin-top:10px;${unread("margin-top")}margin:0}`,
		`.longhand-important{margin-top:10px!important;${unread("margin-top")}margin:0}`,
		`.idents{will-change:top;${repeat(40, (i) => `will-change:name${i};`)}will-change:top,-webkit-top}`,
		`@keyframes important{from{width:10px;${unread("width")}width:20px!important}}`,
		`@keyframes plain{from{width:10px;${unread("width")}width:20px}}`,
		`@keyframes custom{from{--a:1;${repeat(40, (i) => `--a:${i}!important;`)}--a:2}}`
	].join("\n");

module.exports = { source };
