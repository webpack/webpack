// A call printing as the `if` of the function it calls leaves the `else` after it to the outer `if`.
const calls = [];
let focused = false;
globalThis.contains = () => focused;
globalThis.copy = function (from, to) {
	for (const key in from) {
		if (from[key]) to[key] = from[key];
	}
};
globalThis.makeDialog = (props) => {
	const { visible, onClose, afterClose } = props;
	const wrapper = props.wrapper;
	const content = props.content;
	function focusContent() {
		if (!globalThis.contains(wrapper.current, globalThis.active)) {
			content.current.focus();
		}
	}
	function close() {
		if (visible) {
			afterClose();
		}
	}
	function onVisibleChanged(newVisible) {
		if (newVisible) {
			focusContent();
		} else {
			close();
		}
	}
	let onWrapperClick = null;
	if (visible) {
		onWrapperClick = (event) => {
			if (wrapper.current === event.target) onClose(event);
		};
	}
	props.effect(() => {
		if (!visible) {
			close();
		}
	});
	return { onWrapperClick, onVisibleChanged };
};
for (focused of [true, false]) {
	const dialog = globalThis.makeDialog({
		visible: true,
		wrapper: { current: 1 },
		content: { current: { focus: () => calls.push("focus") } },
		onClose: () => calls.push("close"),
		afterClose: () => calls.push("afterClose"),
		effect: (run) => run()
	});
	dialog.onVisibleChanged(true);
	calls.push("|");
	dialog.onVisibleChanged(false);
	dialog.onWrapperClick({ target: 1 });
}
console.log(calls.join());
