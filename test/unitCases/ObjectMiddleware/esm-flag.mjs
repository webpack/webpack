// An ES module with top-level await, which `require()` cannot load
await Promise.resolve();
globalThis.__serializationFixtureLoaded = true;
