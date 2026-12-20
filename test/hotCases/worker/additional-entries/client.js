// Injected into the worker through the `additionalEntries` hook; stands in for
// the dev server client that drives `check()` from inside the worker.
self.__checkForUpdate = () => module.hot.check(true);
