// A loader and a manifest take the type of their own data as a generic.
import type {
	LoaderContext,
	LoaderDefinition,
	ManifestObjectKnown
} from "webpack";
import webpack from "webpack";

interface MyLoaderData {
	startedAt?: number;
}

export const loader: LoaderDefinition<{}, {}, MyLoaderData> = function (
	source
) {
	const startedAt: number | undefined = this.data.startedAt;
	// @ts-expect-error a key the data type does not declare is refused
	this.data.other;
	return `${source}/* ${startedAt} */`;
};
loader.pitch = (_remaining, _previous, data) => {
	data.startedAt = 1;
};

export const read = (context: LoaderContext<{}, MyLoaderData>) =>
	context.data.startedAt;

export const manifest = new webpack.ManifestPlugin<
	ManifestObjectKnown & { version?: string }
>({
	generate(manifest) {
		manifest.version = "1";
		// @ts-expect-error a field the generic does not declare is refused
		manifest.other = "1";
		return manifest;
	},
	serialize: (manifest) => `${manifest.version}${manifest.assets}`
});

// `generate` is what adds a required field, so its input may lack it.
export const required = new webpack.ManifestPlugin<
	ManifestObjectKnown & { version: string }
>({
	generate(manifest) {
		// @ts-expect-error the field is not there yet
		manifest.version.length;
		return { ...manifest, version: "1" };
	},
	serialize: (manifest) => manifest.version
});

// Without the generics, any key and any field are still accepted.
export const openLoader: LoaderDefinition = function (source) {
	const other: string = this.data.other;
	return `${source}/* ${other} */`;
};

export const openManifest = new webpack.ManifestPlugin({
	generate(manifest) {
		manifest.other = "1";
		return manifest;
	}
});

export const config: webpack.Configuration = {
	plugins: [manifest, openManifest]
};

// The memo cache takes the key's type alone, as before the value was inferred.
type MemCache =
	NonNullable<webpack.Compilation["moduleMemCaches2"]> extends Map<
		webpack.Module,
		infer Cache
	>
		? Cache
		: never;
export const readPlainKey = (cache: MemCache, key: webpack.Module) => {
	cache.set<webpack.Module>(key, 1);
	return cache.get<webpack.Module>(key);
};
export const readInferred = (
	cache: MemCache,
	key: webpack.Module
): string | undefined => cache.get(key);
