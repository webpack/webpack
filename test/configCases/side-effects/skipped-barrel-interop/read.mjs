import * as commonjs from "./commonjs-barrel.js";
import {
	dynamic,
	esm,
	external,
	flagged,
	func,
	json,
	named,
	primitive,
	redirect,
	strict,
	style,
	text,
	unwrapped
} from "./commonjs-barrel.js";
import formsDefault, { binding, getter } from "./commonjs-forms-barrel.js";
import wholeBarrel from "./default-barrel.js";
import * as looseChain from "./loose-chain-barrel.js";
import * as loose from "./loose-esm-barrel.js";
import * as members from "./members-barrel.js";
import * as strictChain from "./strict-chain-barrel.mjs";
import * as strictEsm from "./strict-esm-barrel.mjs";

export const values = {
	named,
	flagged,
	dynamic,
	redirect,
	esm,
	strict,
	unwrapped,
	json,
	external,
	binding,
	getter
};

export const defaults = {
	named: named.default,
	flagged: flagged.default,
	dynamic: dynamic.default,
	redirect: redirect.default,
	esm: esm.default,
	strict: strict.default,
	unwrapped: unwrapped.default,
	json: json.default,
	external: external.default,
	binding: binding.default,
	getter: getter.default
};

export const inner = {
	named: named.default.default,
	flagged: flagged.default.default,
	dynamic: dynamic.default.default,
	esm: esm.default.default,
	strict: strict.default.default,
	json: json.default.default,
	external: external.default.default,
	namespace: commonjs.named.default.default
};

export const namedMembers = {
	named: named.a,
	flagged: flagged.a,
	dynamic: dynamic.a,
	esm: esm.a,
	strict: strict.a,
	unwrapped: unwrapped.a,
	json: json.a,
	external: external.a,
	namespace: commonjs.flagged.a
};

export const flags = {
	flagged: flagged.__esModule,
	dynamic: dynamic.__esModule
};

export const destructured = () => {
	const { default: namedDefault, a: namedA } = named;
	const { default: flaggedDefault, a: flaggedA } = flagged;
	const { default: jsonDefault, a: jsonA } = json;
	return { namedDefault, namedA, flaggedDefault, flaggedA, jsonDefault, jsonA };
};

export const calls = {
	func: func(),
	default: func.default(),
	member: func.a
};

export const simple = {
	primitive,
	length: primitive.length,
	primitiveDefault: primitive.default,
	text,
	style: typeof style.a
};

export const viaDefault = {
	forms: formsDefault,
	member: wholeBarrel.a,
	default: wholeBarrel.default,
	defaultDefault: wholeBarrel.default.default
};

export const viaMembers = {
	namedDefault: members.namedDefault,
	namedInner: members.namedInner,
	namedInnerA: members.namedInnerA,
	flaggedDefault: members.flaggedDefault,
	dynamicDefault: members.dynamicDefault,
	jsonDefault: members.jsonDefault,
	jsonInner: members.jsonInner,
	unwrappedDefault: members.unwrappedDefault
};

export const viaEsm = {
	loose: {
		named: loose.named,
		namedDefault: loose.named.default,
		namedA: loose.namedA,
		flagged: loose.flagged,
		flaggedDefault: loose.flagged.default,
		flaggedA: loose.flaggedA,
		dynamic: loose.dynamic,
		redirect: loose.redirect.a,
		json: loose.json,
		jsonDefault: loose.json.default,
		text: loose.text,
		barrel: loose.defaultBarrel.a,
		namespaceDefault: loose.namedNamespace.default,
		flaggedNamespaceDefault: loose.flaggedNamespace.default,
		esmNamespaceDefault: loose.esmNamespace.default
	},
	strict: {
		named: strictEsm.named,
		namedDefault: strictEsm.named.default,
		namedA: strictEsm.namedA,
		flagged: strictEsm.flagged,
		flaggedDefault: strictEsm.flagged.default,
		flaggedA: strictEsm.flaggedA,
		dynamic: strictEsm.dynamic,
		redirect: strictEsm.redirect.a,
		json: strictEsm.json,
		jsonDefault: strictEsm.json.default,
		text: strictEsm.text,
		barrel: strictEsm.defaultBarrel.a,
		namespaceDefault: strictEsm.namedNamespace.default,
		flaggedNamespaceDefault: strictEsm.flaggedNamespace.default,
		esmNamespaceDefault: strictEsm.esmNamespace.default
	}
};

export const viaChain = {
	loose: {
		named: looseChain.named,
		namedDefault: looseChain.named.default,
		renamed: looseChain.renamed,
		renamedDefault: looseChain.renamed.default,
		jsonDefault: looseChain.json.default,
		dynamicDefault: looseChain.dynamic.default,
		memberDefault: looseChain.namedDefault,
		memberInner: looseChain.namedDefault.default
	},
	strict: {
		named: strictChain.named,
		namedDefault: strictChain.named.default,
		renamed: strictChain.renamed,
		renamedDefault: strictChain.renamed.default,
		jsonDefault: strictChain.json.default,
		dynamicDefault: strictChain.dynamic.default,
		memberDefault: strictChain.namedDefault,
		memberInner: strictChain.namedDefault.default
	}
};
