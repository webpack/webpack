/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const ValidationError = require("schema-utils").ValidationError;
const {
	CachedSource,
	ConcatSource,
	OriginalSource,
	PrefixSource,
	RawSource,
	ReplaceSource,
	SourceMapSource
} = require("webpack-sources");
/** @type {typeof SyntaxParserParserPosition} */
const ParserPosition = require("../javascript/syntax").parser.ParserPosition;
const SerializerMiddleware = require("../serialization/SerializerMiddleware");
const { register } = require("./serialization");

/** @import { Source } from "webpack-sources" */
/**
 * What a replace source writes: its original source and name, the replacement
 * count, each replacement's start and end, then each one's content and name.
 * @typedef {Source | string | number | undefined} ReplaceSourceStreamValue
 */
/**
 * @import {
 * 	ObjectDeserializerContext,
 * 	ObjectSerializerContext
 * } from "../serialization/ObjectMiddleware.js"
 */
/** @import { ParserPosition as SyntaxParserParserPosition } from "../javascript/syntax-parser.js" */

const CURRENT_MODULE = "webpack/lib/util/registerExternalSerializer";

/**
 * How many `CachedSource` originals are being written around the current value.
 * Serializers write synchronously, so the count covers exactly their subtree.
 */
let originalDepth = 0;

/**
 * The original of a `CachedSource`, wrapped so its lazy section can tell the
 * `CachedSource`s inside it that they are nested.
 */
class CachedSourceOriginal {
	/**
	 * @param {Source} source the original source
	 */
	constructor(source) {
		this.source = source;
	}
}

/**
 * Writes the original of a `CachedSource`, counting it as an enclosing original.
 * @param {Source | (() => Source)} source the original source, or a restored lazy of it
 * @param {(value: Source | (() => Source)) => void} write write of the serializer context
 * @returns {void}
 */
const writeOriginal = (source, write) => {
	originalDepth++;
	try {
		write(source);
	} finally {
		originalDepth--;
	}
};

register(
	// read back unwrapped, so a restored lazy yields the source itself
	/** @type {new (source: Source) => CachedSourceOriginal | Source} */
	(CachedSourceOriginal),
	CURRENT_MODULE,
	"webpack-sources/CachedSource/original",
	new (class CachedSourceOriginalSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {CachedSourceOriginal | Source} original the wrapped original
		 * @param {ObjectSerializerContext<readonly (Source | (() => Source))[]>} context context
		 * @returns {void}
		 */
		serialize(original, context) {
			writeOriginal(
				/** @type {CachedSourceOriginal} */ (original).source,
				context.write
			);
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[Source]>} context context
		 * @returns {Source} the original source, unwrapped
		 */
		deserialize(context) {
			return context.read();
		}
	})()
);

register(
	CachedSource,
	CURRENT_MODULE,
	"webpack-sources/CachedSource",
	new (class CachedSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * A `CachedSource` inside another one's original is read only when the
		 * outer cache misses, so it skips its own cached data and lazy section.
		 * @param {CachedSource} source the cached source to be serialized
		 * @param {ObjectSerializerContext<readonly (Source | (() => Source) | CachedSourceOriginal | ReturnType<CachedSource["getCachedData"]> | undefined)[]>} context context
		 * @returns {void}
		 */
		serialize(source, context) {
			const original = source.originalLazy();
			if (originalDepth > 0) {
				// a restored original stays lazy, so its bytes are reused as they are
				writeOriginal(
					typeof original === "function" &&
						SerializerMiddleware.isLazy(original)
						? original
						: source.original(),
					context.write
				);
				context.write(undefined);
				return;
			}
			const { writeLazy } = context;
			// The cached data holds a raw source's buffer too, and buffers are only
			// deduplicated within one section, so a lazy one would store it twice.
			if (writeLazy && !(original instanceof RawSource)) {
				writeLazy(
					typeof original === "function"
						? original
						: new CachedSourceOriginal(original)
				);
			} else {
				writeOriginal(source.original(), context.write);
			}
			context.write(source.getCachedData());
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[Source | (() => Source), ReturnType<CachedSource["getCachedData"]> | undefined]>} context context
		 * @returns {CachedSource} cached source
		 */
		deserialize(context) {
			return new CachedSource(context.read(), context.rest.read());
		}
	})()
);

register(
	RawSource,
	CURRENT_MODULE,
	"webpack-sources/RawSource",
	new (class RawSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {RawSource} source the raw source to be serialized
		 * @param {ObjectSerializerContext<[Buffer, boolean]>} context context
		 * @returns {void}
		 */
		serialize(source, context) {
			context.write(source.buffer()).write(!source.isBuffer());
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[Buffer, boolean]>} context context
		 * @returns {RawSource} raw source
		 */
		deserialize(context) {
			return new RawSource(context.read(), context.rest.read());
		}
	})()
);

register(
	ConcatSource,
	CURRENT_MODULE,
	"webpack-sources/ConcatSource",
	new (class ConcatSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {ConcatSource} source the concat source to be serialized
		 * @param {ObjectSerializerContext<[ReturnType<ConcatSource["getChildren"]>]>} context context
		 * @returns {void}
		 */
		serialize(source, context) {
			context.write(source.getChildren());
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[ReturnType<ConcatSource["getChildren"]>]>} context context
		 * @returns {ConcatSource} concat source
		 */
		deserialize(context) {
			const source = new ConcatSource();
			source.addAllSkipOptimizing(context.read());
			return source;
		}
	})()
);

register(
	PrefixSource,
	CURRENT_MODULE,
	"webpack-sources/PrefixSource",
	new (class PrefixSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {PrefixSource} source the prefix source to be serialized
		 * @param {ObjectSerializerContext<[string, Source]>} context context
		 * @returns {void}
		 */
		serialize(source, context) {
			context.write(source.getPrefix()).write(source.original());
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[string, Source]>} context context
		 * @returns {PrefixSource} prefix source
		 */
		deserialize(context) {
			return new PrefixSource(context.read(), context.rest.read());
		}
	})()
);

register(
	ReplaceSource,
	CURRENT_MODULE,
	"webpack-sources/ReplaceSource",
	new (class ReplaceSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {ReplaceSource} source the replace source to be serialized
		 * @param {ObjectSerializerContext<readonly ReplaceSourceStreamValue[]>} context context
		 * @returns {void}
		 */
		serialize(source, { write }) {
			write(source.original());
			write(source.getName());
			const replacements = source.getReplacements();
			write(replacements.length);
			for (const repl of replacements) {
				write(repl.start);
				write(repl.end);
			}
			for (const repl of replacements) {
				write(repl.content);
				write(repl.name);
			}
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<readonly ReplaceSourceStreamValue[]>} context context
		 * @returns {ReplaceSource} replace source
		 */
		deserialize({ read }) {
			const source = new ReplaceSource(
				/** @type {Source} */ (read()),
				/** @type {string | undefined} */ (read())
			);
			const len = /** @type {number} */ (read());
			/** @type {number[]} */
			const startEndBuffer = [];
			for (let i = 0; i < len; i++) {
				startEndBuffer.push(
					/** @type {number} */ (read()),
					/** @type {number} */ (read())
				);
			}
			let j = 0;
			for (let i = 0; i < len; i++) {
				source.replace(
					startEndBuffer[j++],
					startEndBuffer[j++],
					/** @type {string} */ (read()),
					/** @type {string | undefined} */ (read())
				);
			}
			return source;
		}
	})()
);

register(
	OriginalSource,
	CURRENT_MODULE,
	"webpack-sources/OriginalSource",
	new (class OriginalSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {OriginalSource} source the original source to be serialized
		 * @param {ObjectSerializerContext<[Buffer, string]>} context context
		 * @returns {void}
		 */
		serialize(source, context) {
			context.write(source.buffer()).write(source.getName());
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[Buffer, string]>} context context
		 * @returns {OriginalSource} original source
		 */
		deserialize(context) {
			return new OriginalSource(context.read(), context.rest.read());
		}
	})()
);

register(
	ParserPosition,
	CURRENT_MODULE,
	"webpack/ParserPosition",
	new (class ParserPositionSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {InstanceType<typeof ParserPosition>} pos the position to be serialized
		 * @param {ObjectSerializerContext<[number, number]>} context context
		 * @returns {void}
		 */
		serialize(pos, context) {
			context.write(pos.line).write(pos.column);
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[number, number]>} context context
		 * @returns {InstanceType<typeof ParserPosition>} position
		 */
		deserialize(context) {
			return new ParserPosition(context.read(), context.rest.read());
		}
	})()
);

register(
	SourceMapSource,
	CURRENT_MODULE,
	"webpack-sources/SourceMapSource",
	new (class SourceMapSourceSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {SourceMapSource} source the source map source to be serialized
		 * @param {ObjectSerializerContext<[ReturnType<SourceMapSource["getArgsAsBuffers"]>]>} context context
		 * @returns {void}
		 */
		serialize(source, context) {
			context.write(source.getArgsAsBuffers());
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<[ReturnType<SourceMapSource["getArgsAsBuffers"]>]>} context context
		 * @returns {SourceMapSource} source source map source
		 */
		deserialize(context) {
			return new SourceMapSource(...context.read());
		}
	})()
);

register(
	ValidationError,
	CURRENT_MODULE,
	"schema-utils/ValidationError",
	new (class ValidationErrorSerializer {
		/**
		 * Serializes this instance into the provided serializer context.
		 * @param {InstanceType<typeof ValidationError>} error the source map source to be serialized
		 * @param {ObjectSerializerContext<ConstructorParameters<typeof ValidationError>>} context context
		 * @returns {void}
		 */
		serialize(error, context) {
			context
				.write(error.errors)
				.write(error.schema)
				.write({
					name: error.headerName,
					baseDataPath: error.baseDataPath,
					postFormatter: error.postFormatter || undefined
				});
		}

		/**
		 * Restores this instance from the provided deserializer context.
		 * @param {ObjectDeserializerContext<ConstructorParameters<typeof ValidationError>>} context context
		 * @returns {InstanceType<typeof ValidationError>} error
		 */
		deserialize(context) {
			const c1 = context.rest;
			return new ValidationError(context.read(), c1.read(), c1.rest.read());
		}
	})()
);
