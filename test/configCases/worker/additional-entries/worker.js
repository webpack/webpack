// Read at evaluation: the injected entry has to run before this module.
const injectedBefore = self.__INJECTED_WORKER_ENTRY__;

self.onmessage = () => {
	self.postMessage(injectedBefore);
};
