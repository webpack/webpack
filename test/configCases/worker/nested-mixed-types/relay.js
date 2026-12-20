export const relay = (name, level, createChild) => {
	self.onmessage = async () => {
		const lazy = await import("./lazy");
		const own = `${name}[${self.__workerType__}](${lazy[level]})`;
		if (!createChild) {
			self.postMessage(own);
			return;
		}
		const child = createChild();
		child.onmessage = (event) => {
			self.postMessage(`${own} > ${event.data}`);
			child.terminate();
		};
		child.postMessage("start");
	};
};
