"use strict";

const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { isServerComponentRoute } = require("./directives");

const root = path.resolve(__dirname, "..");
/** Exports that only run on the server. Expo's preset handles `loader` itself. */
const SERVER_EXPORTS = new Set(["generateStaticParams", "generateMetadata"]);

const toRequest = (from, to) => {
	const request = path.relative(path.dirname(from), path.join(root, to)).split(path.sep).join("/");
	return request.startsWith(".") ? request : `./${request}`;
};

/** Removes every top-level statement that the given ones don't need. */
const keepOnly = (program, roots) => {
	const kept = new Set();
	const keep = (statement) => {
		if (kept.has(statement.node)) return;
		kept.add(statement.node);
		statement.traverse({
			ReferencedIdentifier(identifier) {
				const binding = identifier.scope.getBinding(identifier.node.name);
				if (!binding || binding.scope !== program.scope) return;
				keep(binding.path.find((parent) => parent.parentPath === program));
			}
		});
	};
	for (const statement of roots) keep(statement);
	for (const statement of program.get("body")) {
		if (!kept.has(statement.node)) statement.remove();
	}
};

/**
 * Babel plugin for webpack and Metro: a page or layout in app/ with `export default async` is a
 * server component. The "react-server" bundle gets it as a server function, the other bundles
 * get a component that shows what it returns.
 */
module.exports = (api) => {
	const { template, types } = api;
	const isReactServer = api.caller((caller) => Boolean(caller && caller.isReactServer));
	const isServer = api.caller((caller) => Boolean(caller && caller.isServer));
	const statements = (code) => template.statements(code, { plugins: ["jsx"] })();

	return {
		name: "server-component-routes",
		visitor: {
			Program(program, { file }) {
				const { filename } = file.opts;
				const key = `./${path.relative(root, filename).split(path.sep).join("/")}`;
				if (!isServerComponentRoute(key, file.code)) return;

				const page = program.get("body").find((node) => node.isExportDefaultDeclaration());
				const kind = /\/_layout\.[^/]+$/.test(key) ? "ServerComponentLayout" : "ServerComponentPage";
				const isExport = (node) => node.isExportNamedDeclaration();
				// tells Metro to put the file in its "react-server" bundle too
				file.metadata.reactServerReference = pathToFileURL(filename).href;
				file.metadata.reactServerExportNames = ["default"];
				const id = JSON.stringify(key);

				if (isReactServer) {
					// everything the module does when it loads, without what the other builds use
					const isEffect = (node) =>
						node.isImportDeclaration()
							? node.node.specifiers.length === 0
							: !node.isDeclaration();
					keepOnly(program, [...program.get("body").filter(isEffect), page]);
					const { declaration } = page.node;
					const component = declaration.id || program.scope.generateUidIdentifier("component");
					const route = program.scope.generateUidIdentifier("route").name;
					if (types.isFunctionDeclaration(declaration)) {
						declaration.id = component;
						page.replaceWith(declaration);
					} else {
						page.replaceWith(
							types.variableDeclaration("const", [types.variableDeclarator(component, declaration)])
						);
					}
					const checkParams = JSON.stringify(toRequest(filename, "lib/check-params"));
					program.pushContainer("body", statements(`
						import { registerServerReference } from "react-server-dom-webpack/server";
						import { checkParams } from ${checkParams};
						const ${route} = async (params) => ${component.name}(checkParams(params));
						registerServerReference(${route}, ${id}, "default");
						export default ${route};
					`));
					return;
				}

				page.remove();
				keepOnly(
					program,
					program.get("body").filter((node) => {
						// styles
						if (node.isImportDeclaration()) return node.node.specifiers.length === 0;
						const names = Object.keys(node.getOuterBindingIdentifiers());
						return isExport(node) && (isServer || !names.some((name) => SERVER_EXPORTS.has(name)));
					})
				);
				const route = JSON.stringify(toRequest(filename, "components/server-component-route"));
				program.pushContainer("body", statements(`
					import { createServerReference } from "react-server-dom-webpack/client";
					import { callServerRSC } from "expo-router/rsc/internal";
					import { ${kind} } from ${route};
					const render = createServerReference(${JSON.stringify(`${key}#default`)}, callServerRSC);
					export default function ServerRoute() {
						return <${kind} name={${id}} render={render} />;
					}
				`));
			}
		}
	};
};
