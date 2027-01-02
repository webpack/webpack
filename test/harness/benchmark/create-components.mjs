// No large JSX or TSX source ships in the repo, so generate one. It is React
// code as an application writes it: hooks, conditional and mapped children,
// spread attributes, fragments, entities in text, and members as element names.

/**
 * @param {number} index component index
 * @param {boolean} typescript whether to annotate it with types
 * @returns {string} one component's source
 */
function component(index, typescript) {
	const name = `Panel${index}`;
	/**
	 * @param {string} text text only TypeScript reads
	 * @returns {string} that text, or nothing for JavaScript
	 */
	const type = (text) => (typescript ? text : "");

	return `${type(`interface ${name}Props<T extends Row = Row> extends BaseProps {
	readonly rows: readonly T[];
	title?: string;
	onSelect?: (row: T, event: MouseEvent<HTMLLIElement>) => void;
	render: { [K in keyof T]?: (value: T[K]) => ReactNode };
}

`)}const use${name} = ${type("<T extends Row,>")}(rows${type(": readonly T[]")}, query${type(": string")}) =>
	useMemo(() => rows.filter((row) => row.label.includes(query)), [rows, query]);

export function ${name}${type("<T extends Row = Row>")}({ rows, title = "Panel ${index}", onSelect, render, ...rest }${type(`: ${name}Props<T>`)})${type(": ReactElement | null")} {
	const [query, setQuery] = useState${type("<string>")}("");
	const list = useRef${type("<HTMLUListElement | null>")}(null);
	const visible = use${name}(rows, query);
	if (visible.length === ${index % 7}) return null;
	return (
		<Layout.Section id="panel-${index}" className={styles.panel} {...rest}>
			{/* heading */}
			<h2 data-index={${index}} hidden={!title}>
				{title} &mdash; {visible.length} of {rows.length} items &amp; more
			</h2>
			<input type="search" value={query} onChange={(event) => setQuery(event.target.value)} />
			<ul ref={list} style={{ margin: 0, padding: ${index % 10} }}>
				{visible.map((row) => (
					<li key={row.id} onClick={(event) => onSelect && onSelect(row${type(" as T")}, event)}>
						<strong>{row.label}</strong>: {render.amount ? render.amount(row.amount) : <em>{row.amount}</em>}
					</li>
				))}
			</ul>
			{query === "" ? <Empty text='Type to "search"' /> : <><Count value={visible.length} /><br /></>}
		</Layout.Section>
	);
}

`;
}

/**
 * @param {number} count number of components
 * @param {boolean} typescript whether the source is TSX rather than JSX
 * @returns {string} a module of that many React components
 */
export default function createComponents(count, typescript) {
	let out = `import { useMemo, useRef, useState } from "react";
${typescript ? 'import type { MouseEvent, ReactElement, ReactNode } from "react";\n' : ""}import { Count, Empty, Layout } from "./shared";
import * as styles from "./styles.module.css";

${typescript ? "interface Row { id: number; label: string; amount: number }\ntype BaseProps = { className?: string };\n\n" : ""}`;
	for (let i = 0; i < count; i++) out += component(i, typescript);
	return out;
}
