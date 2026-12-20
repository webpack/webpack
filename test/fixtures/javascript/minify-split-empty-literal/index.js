var log = [];
var tree = { children: [] };
var stack = [tree.children];
tree.children.push("a");
log.push(stack.length, stack[0][0], tree.children[0]);
var once = { items: {} };
log.push(JSON.stringify(once.items));
var shared = { list: [] };
function add(value) {
	shared.list.push(value);
}
add(1);
add(2);
log.push(shared.list.join("+"));
var kept = { list: [], size: 0 };
kept.list.push(kept.size);
log.push(kept.list.length);
console.log(log.join());
