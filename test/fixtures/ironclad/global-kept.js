"use strict";

// The global object is a root for the life of the realm.
module.exports.run = () => {
	globalThis.__ironcladFixtureState = { created: Date.now() }; // kept
};

module.exports.dispose = () => {
	delete globalThis.__ironcladFixtureState;
};
