// Read at evaluation: the injected entries have to run before this module.
const injectedBefore = [
	self.__INJECTED_WORKER_ENTRY__,
	self.__SIDE_EFFECT_FREE_ENTRY__
];

self.onmessage = () => {
	self.postMessage(injectedBefore);
};

export {};
