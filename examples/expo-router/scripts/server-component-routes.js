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
 * Babel plugin for webpack and Metro: a page in app/ with `export default async` is a server
 * component. The "react-server" bundle gets the page as a server function, the other bundles
 * get a component that shows what it returns.
 */
module.exports = (api) => {
	const { template } = api;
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
				if (/\/_layout\.[^/]+$/.test(key)) {
					throw page.buildCodeFrameError("A layout can't be a server component.");
				}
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
					const declaration = page.get("declaration");
					if (!declaration.node.id) {
						const name = program.scope.generateUidIdentifier("page");
						if (declaration.isFunctionDeclaration()) declaration.node.id = name;
						else {
							page.insertBefore(api.types.variableDeclaration("const", [
								api.types.variableDeclarator(name, declaration.node)
							]));
							declaration.replaceWith(api.types.cloneNode(name));
						}
					}
					const { name } = page.node.declaration.id || page.node.declaration;
					program.pushContainer("body", statements(`
						import { registerServerReference } from "react-server-dom-webpack/server";
						registerServerReference(${name}, ${id}, "default");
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
					import { ServerComponentRoute } from ${route};
					const serverPage = createServerReference(${JSON.stringify(`${key}#default`)}, callServerRSC);
					export default function ServerPage() {
						return <ServerComponentRoute name={${id}} page={serverPage} />;
					}
				`));
			}
		}
	};
};
