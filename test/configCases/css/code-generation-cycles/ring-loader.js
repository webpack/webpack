"use strict";

/** @type {import("../../../../").LoaderDefinition<{ size: number }>} */
module.exports = function ringLoader() {
	const { size } = this.getOptions();
	const index = Number(this.resourceQuery.slice(1));
	const next = (index + 1) % size;
	return `@value v${next} from "./ring.module.css?${next}";
@value v${index}: ${index}px;

.ring-${index} {
	width: v${next};
}
`;
};
