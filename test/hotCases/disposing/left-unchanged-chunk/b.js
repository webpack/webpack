import { state } from "./counter";

if (module.hot) {
	module.hot.dispose(() => {
		state.disposed++;
	});
}

export default "b";
