"use strict";

const Dependency = require("../../lib/graph/Dependency");
const ModuleDependency = require("../../lib/dependencies/core/ModuleDependency");
const Module = require("../../lib/module/Module");
const ModuleGraph = require("../../lib/graph/ModuleGraph");
const ModuleProfile = require("../../lib/module/ModuleProfile");

/**
 * @returns {Module} module
 */
const createModule = () => new Module("javascript/auto", null, null);

describe("ModuleGraph", () => {
	describe("_removeStaleOutgoingConnections", () => {
		it("removes only connections of the stale dependencies from both sides", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const targetA = createModule();
			const targetB = createModule();
			const staleDependency = new Dependency();
			const freshDependency = new Dependency();
			moduleGraph.setResolvedModule(origin, staleDependency, targetA);
			moduleGraph.setResolvedModule(origin, freshDependency, targetB);

			moduleGraph._removeStaleOutgoingConnections(
				origin,
				new Set([staleDependency])
			);

			const outgoing = [...moduleGraph.getOutgoingConnections(origin)];
			expect(outgoing).toHaveLength(1);
			expect(outgoing[0].module).toBe(targetB);
			expect([...moduleGraph.getIncomingConnections(targetA)]).toHaveLength(0);
			expect([...moduleGraph.getIncomingConnections(targetB)]).toHaveLength(1);
		});
	});

	describe("_flushUnassignedConnections", () => {
		it("makes connections resolvable by dependency without a parent module", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			const dependency = new Dependency();
			moduleGraph.setResolvedModule(origin, dependency, target);

			// without a parent module the lazy flush in getConnection cannot run
			moduleGraph._flushUnassignedConnections(origin);

			const connection =
				/** @type {import("../../lib/graph/ModuleGraphConnection")} */
				(moduleGraph.getConnection(dependency));
			expect(connection).toBeDefined();
			expect(connection.module).toBe(target);
		});

		it("without the flush the connection is not found", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			const dependency = new Dependency();
			moduleGraph.setResolvedModule(origin, dependency, target);

			expect(moduleGraph.getConnection(dependency)).toBeUndefined();
		});
	});

	describe("_forkModule", () => {
		it("finds forked connections that a condition looked up while forking", () => {
			const previousGraph = new ModuleGraph();
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const targetA = createModule();
			const targetB = createModule();
			const first = new Dependency();
			const second = new Dependency();
			moduleGraph.setParents(first, origin, origin);
			moduleGraph.setParents(second, origin, origin);
			previousGraph.setResolvedModule(origin, first, targetA);
			previousGraph.setResolvedModule(origin, second, targetB);
			// like a plugin's condition: the first records a missing connection,
			// the second empties the pending list
			first.getCondition = (graph) => {
				if (graph === moduleGraph) graph.getConnection(first);
				return null;
			};
			second.getCondition = (graph) => {
				if (graph === moduleGraph) graph.getConnection(first);
				return null;
			};

			moduleGraph._forkModule(previousGraph, origin);

			const firstConnection =
				/** @type {import("../../lib/graph/ModuleGraphConnection")} */
				(moduleGraph.getConnection(first));
			const secondConnection =
				/** @type {import("../../lib/graph/ModuleGraphConnection")} */
				(moduleGraph.getConnection(second));
			expect(firstConnection.module).toBe(targetA);
			expect(secondConnection.module).toBe(targetB);
			expect(
				[...moduleGraph.getOutgoingConnections(origin)].map((c) => c.module)
			).toEqual([targetA, targetB]);
		});

		it("adds every forked connection to a target that consecutive dependencies share", () => {
			const previousGraph = new ModuleGraph();
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			const first = new Dependency();
			const second = new Dependency();
			previousGraph.setResolvedModule(origin, first, target);
			previousGraph.setResolvedModule(origin, second, target);

			moduleGraph._forkModule(previousGraph, origin);

			expect(
				[...moduleGraph.getIncomingConnections(target)].map((c) => c.dependency)
			).toEqual([first, second]);
		});
	});

	describe("_forkModule records", () => {
		it("copies the profile and issuer of a module without connections", () => {
			const previousGraph = new ModuleGraph();
			const moduleGraph = new ModuleGraph();
			const issuer = createModule();
			const module = createModule();
			const bare = createModule();
			const profile = new ModuleProfile();
			previousGraph.setIssuer(module, issuer);
			previousGraph.setProfile(module, profile);
			previousGraph._getModuleGraphModule(bare);

			moduleGraph._forkModule(previousGraph, module);
			moduleGraph._forkModule(previousGraph, bare);
			moduleGraph._forkModule(previousGraph, createModule());

			expect(moduleGraph.getIssuer(module)).toBe(issuer);
			expect(moduleGraph.getProfile(module)).toBe(profile);
			expect(moduleGraph._moduleMap.has(bare)).toBe(false);
		});
	});

	describe("_forkModule retargeted dependencies", () => {
		it("copies a dependency retargeted away and back once, to what make resolved", () => {
			const previousGraph = new ModuleGraph();
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			const clone = createModule();
			const other = createModule();
			const before = new Dependency();
			const retargeted = new Dependency();
			const after = new Dependency();
			previousGraph.setParents(retargeted, origin, origin);
			previousGraph.setResolvedModule(origin, before, other);
			previousGraph.setResolvedModule(origin, retargeted, target);
			previousGraph.setResolvedModule(origin, after, other);
			previousGraph.updateModule(retargeted, clone);
			previousGraph.updateModule(retargeted, target);

			moduleGraph._forkModule(previousGraph, origin);

			expect(
				[...moduleGraph.getOutgoingConnections(origin)].map((c) => [
					c.dependency,
					c.module
				])
			).toEqual([
				[before, other],
				[retargeted, target],
				[after, other]
			]);
			expect([...moduleGraph.getIncomingConnections(clone)]).toHaveLength(0);
		});
	});

	describe("_forkModule pending list", () => {
		it("finds a later forked connection after a condition emptied the pending list", () => {
			const previousGraph = new ModuleGraph();
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const targetA = createModule();
			const targetB = createModule();
			const first = new Dependency();
			const second = new Dependency();
			moduleGraph.setParents(first, origin, origin);
			moduleGraph.setParents(second, origin, origin);
			previousGraph.setResolvedModule(origin, first, targetA);
			previousGraph.setResolvedModule(origin, second, targetB);
			// looking up the first connection moves the pending list into the map
			second.getCondition = (graph) => {
				if (graph === moduleGraph) graph.getConnection(first);
				return null;
			};

			moduleGraph._forkModule(previousGraph, origin);

			const secondConnection =
				/** @type {import("../../lib/graph/ModuleGraphConnection")} */
				(moduleGraph.getConnection(second));
			expect(secondConnection.module).toBe(targetB);
		});
	});

	describe("_removeModule", () => {
		it("detaches incoming and outgoing connections of the removed module", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const removed = createModule();
			const target = createModule();
			moduleGraph.setResolvedModule(origin, new Dependency(), removed);
			moduleGraph.setResolvedModule(removed, new Dependency(), target);

			moduleGraph._removeModule(removed);

			expect([...moduleGraph.getOutgoingConnections(origin)]).toHaveLength(0);
			expect([...moduleGraph.getIncomingConnections(target)]).toHaveLength(0);
		});
	});

	describe("mutation journal", () => {
		it("reverses moved connections back to the original module", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const replacement = createModule();
			const incomingSource = createModule();
			const target = createModule();
			moduleGraph.setResolvedModule(origin, new Dependency(), target);
			moduleGraph.setResolvedModule(incomingSource, new Dependency(), origin);

			moduleGraph._startMutationJournal();
			moduleGraph.moveModuleConnections(origin, replacement, () => true);

			expect([...moduleGraph.getOutgoingConnections(replacement)]).toHaveLength(
				1
			);
			expect([...moduleGraph.getIncomingConnections(replacement)]).toHaveLength(
				1
			);

			moduleGraph._restoreFromMutationJournal();

			const outgoing = [...moduleGraph.getOutgoingConnections(origin)];
			expect(outgoing).toHaveLength(1);
			expect(outgoing[0].originModule).toBe(origin);
			expect(outgoing[0].module).toBe(target);
			const incoming = [...moduleGraph.getIncomingConnections(origin)];
			expect(incoming).toHaveLength(1);
			expect(incoming[0].module).toBe(origin);
			expect([...moduleGraph.getOutgoingConnections(replacement)]).toHaveLength(
				0
			);
			expect([...moduleGraph.getIncomingConnections(replacement)]).toHaveLength(
				0
			);
		});

		it("removes copied connections from the copy target and its modules", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const replacement = createModule();
			const target = createModule();
			moduleGraph.setResolvedModule(origin, new Dependency(), target);

			moduleGraph._startMutationJournal();
			moduleGraph.copyOutgoingModuleConnections(
				origin,
				replacement,
				() => true
			);

			expect([...moduleGraph.getOutgoingConnections(replacement)]).toHaveLength(
				1
			);
			expect([...moduleGraph.getIncomingConnections(target)]).toHaveLength(2);

			moduleGraph._restoreFromMutationJournal();

			expect([...moduleGraph.getOutgoingConnections(replacement)]).toHaveLength(
				0
			);
			expect([...moduleGraph.getIncomingConnections(target)]).toHaveLength(1);
			expect([...moduleGraph.getOutgoingConnections(origin)]).toHaveLength(1);
		});

		it("reverses a dependency retargeted to another module", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const barrel = createModule();
			const target = createModule();
			const dependency = new Dependency();
			const idsSymbol = Symbol("ids");
			moduleGraph.setParents(dependency, origin, origin, 0);
			moduleGraph.setResolvedModule(origin, dependency, barrel);
			const connection =
				/** @type {import("../../lib/graph/ModuleGraphConnection")} */
				(moduleGraph.getConnection(dependency));
			moduleGraph.getMeta(dependency)[idsSymbol] = ["a"];

			moduleGraph._startMutationJournal();
			moduleGraph.updateModule(dependency, target);
			moduleGraph.getMeta(dependency)[idsSymbol] = ["b"];
			expect(connection.isActive(undefined)).toBe(false);

			moduleGraph._restoreFromMutationJournal();

			expect(moduleGraph.getConnection(dependency)).toBe(connection);
			expect(connection.isActive(undefined)).toBe(true);
			expect(connection.conditional).toBe(false);
			expect([...moduleGraph.getOutgoingConnections(origin)]).toEqual([
				connection
			]);
			expect([...moduleGraph.getIncomingConnections(target)]).toHaveLength(0);
			expect(moduleGraph.getMeta(dependency)[idsSymbol]).toEqual(["a"]);
		});

		it("reverses metadata written for a dependency kept on its module", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			const dependency = new Dependency();
			const idsSymbol = Symbol("ids");
			moduleGraph.setParents(dependency, origin, origin, 0);
			moduleGraph.setResolvedModule(origin, dependency, target);

			moduleGraph._startMutationJournal();
			moduleGraph.updateModule(dependency, target);
			moduleGraph.getMeta(dependency)[idsSymbol] = ["b"];

			moduleGraph._restoreFromMutationJournal();

			expect(moduleGraph.getMeta(dependency)[idsSymbol]).toBeUndefined();
			expect([...moduleGraph.getIncomingConnections(target)]).toHaveLength(1);
		});

		it("reverses the order and source order set by updateParent", () => {
			const moduleGraph = new ModuleGraph();
			const parent = createModule();
			const barrel = createModule();
			const leaf = createModule();
			const first = new ModuleDependency("./first", 0);
			const second = new ModuleDependency("./second", 0);
			const firstOrigin = new ModuleDependency("./leaf", 5);
			const secondOrigin = new ModuleDependency("./leaf", 1);
			parent.dependencies.push(first, second);
			moduleGraph.setParents(first, parent, parent, 0);
			moduleGraph.setParents(second, parent, parent, 1);
			moduleGraph.setResolvedModule(barrel, firstOrigin, leaf);
			moduleGraph.setResolvedModule(barrel, secondOrigin, leaf);
			const [firstConnection, secondConnection] =
				moduleGraph.getOutgoingConnections(barrel);
			const reorder = () => {
				moduleGraph.updateParent(first, firstConnection, parent);
				moduleGraph.updateParent(second, secondConnection, parent);
				moduleGraph.finishUpdateParent();
			};

			moduleGraph._startMutationJournal();
			reorder();
			expect(parent.dependencies).toEqual([second, first]);

			moduleGraph._restoreFromMutationJournal();

			expect(parent.dependencies).toEqual([first, second]);
			expect(moduleGraph.getParentBlockIndex(first)).toBe(0);
			expect(moduleGraph.getParentBlockIndex(second)).toBe(1);
			// the next seal finds no source order left over and sorts again
			reorder();
			expect(parent.dependencies).toEqual([second, first]);
		});

		it("keeps the first pass when a reseal starts the journal again", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			const replacement = createModule();
			const dependency = new Dependency();
			moduleGraph.setParents(dependency, origin, origin, 0);
			moduleGraph.setResolvedModule(origin, dependency, target);
			const connection =
				/** @type {import("../../lib/graph/ModuleGraphConnection")} */
				(moduleGraph.getConnection(dependency));

			moduleGraph._startMutationJournal();
			moduleGraph.updateModule(dependency, replacement);
			moduleGraph._startMutationJournal();

			moduleGraph._restoreFromMutationJournal();

			expect(moduleGraph.getConnection(dependency) === connection).toBe(true);
			expect([...moduleGraph.getIncomingConnections(replacement)]).toHaveLength(
				0
			);
		});

		it("does nothing when no journal was started", () => {
			const moduleGraph = new ModuleGraph();
			const origin = createModule();
			const target = createModule();
			moduleGraph.setResolvedModule(origin, new Dependency(), target);

			moduleGraph._restoreFromMutationJournal();

			expect([...moduleGraph.getOutgoingConnections(origin)]).toHaveLength(1);
		});
	});
});
