import { shared } from "./shared";
import { state } from "./state";

export default () => `a ${shared()} ${state.value}`;
