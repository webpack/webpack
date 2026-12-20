// Only a whole string literal is a chunk stand-in, and a hash length is never 0,
// so none of these is one even in source of our own.
export const inString =
	"see ./@@webpackAnalyzableChunk:W1sibGl0ZXJhbCIsIngiXV0@@ here";
export const noHash = "@@webpackFullHash-0@@";
export const leadingZero = "@@webpackFullHash-08@@";

// Real stand-ins as text: escaped on the way into the bundle, so each keeps its
// value rather than becoming the compilation hash or a chunk's name.
export const fullHash = "@@webpackFullHash@@";
export const shortHash = 'x@@webpackFullHash-8@@y';
export const inTemplate = `@@webpackFullHash@@`;
export const inRegExp = /^@@webpackFullHash@@$/;
export const chained = "@@webpackFullHash@@webpackFullHash@@";
export const chunk = "./@@webpackAnalyzableChunk:W1sibGl0ZXJhbCIsIngiXV0@@";
// Not a name the fill pass replaces, so even raw template text keeps it.
export const rawOther = String.raw`@@webpackOther`;
