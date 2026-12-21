## tokenizes: tokens

```
name[0,3] name[4,11] ;[11,12] function[13,21] name[22,25] ([25,26] name[26,31] )[31,32] {[33,34] name[36,43] =[44,45] name[46,51] ;[51,52] }[53,54] const[55,60] name[61,65] =[66,67] {[68,69] name[71,74] ([74,75] )[75,76] {[77,78] name[79,86] .[86,87] name[87,90] ([90,91] string[91,96|92,95]="run" )[96,97] ;[97,98] }[99,100] }[101,102] ;[102,103] try[104,107] {[108,109] name[111,117] ([117,118] name[118,122] )[122,123] ;[123,124] }[125,126] catch[127,132] {[133,134] name[136,143] .[143,144] name[144,147] ([147,148] )[148,149] ;[149,150] }[151,152] function[153,161] name[162,168] ([168,169] name[169,174] )[174,175] {[176,177] const[179,184] name[185,193] =[194,195] name[196,203] ;[203,204] name[206,209] ([209,210] name[210,215] )[215,216] ;[216,217] name[219,227] .[227,228] name[228,231] ([231,232] )[232,233] ;[233,234] }[235,236] end=237
```

## parses: tree

```
Program[0,237] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,11] name="current"
  body[1]: FunctionDeclaration[13,54]
    id: Identifier[22,25] name="set"
    params: Identifier[26,31] name="value"
    body: BlockStatement[33,54]
      body: ExpressionStatement[36,52]
        expression: AssignmentExpression[36,51] operator="="
          left: Identifier[36,43] name="current"
          right: Identifier[46,51] name="value"
  body[2]: VariableDeclaration[55,103] kind="const"
    declarations: VariableDeclarator[61,102]
      id: Identifier[61,65] name="task"
      init: ObjectExpression[68,102]
        properties: Property[71,100] method kind="init"
          key: Identifier[71,74] name="run"
          value: FunctionExpression[74,100]
            body: BlockStatement[77,100]
              body: ExpressionStatement[79,98]
                expression: CallExpression[79,97]
                  callee: MemberExpression[79,90]
                    object: Identifier[79,86] name="console"
                    property: Identifier[87,90] name="log"
                  arguments: Literal[91,96] value="run" raw="\"run\""
  body[3]: TryStatement[104,152]
    block: BlockStatement[108,126]
      body: ExpressionStatement[111,124]
        expression: CallExpression[111,123]
          callee: Identifier[111,117] name="update"
          arguments: Identifier[118,122] name="task"
    handler: CatchClause[127,152]
      body: BlockStatement[133,152]
        body: ExpressionStatement[136,150]
          expression: CallExpression[136,149]
            callee: MemberExpression[136,147]
              object: Identifier[136,143] name="current"
              property: Identifier[144,147] name="run"
  body[4]: FunctionDeclaration[153,236]
    id: Identifier[162,168] name="update"
    params: Identifier[169,174] name="value"
    body: BlockStatement[176,236]
      body[0]: VariableDeclaration[179,204] kind="const"
        declarations: VariableDeclarator[185,203]
          id: Identifier[185,193] name="previous"
          init: Identifier[196,203] name="current"
      body[1]: ExpressionStatement[206,217]
        expression: CallExpression[206,216]
          callee: Identifier[206,209] name="set"
          arguments: Identifier[210,215] name="value"
      body[2]: ExpressionStatement[219,234]
        expression: CallExpression[219,233]
          callee: MemberExpression[219,231]
            object: Identifier[219,227] name="previous"
            property: Identifier[228,231] name="run"
```

## prints {"mode":"beautify"}: code

```
let current;
function set(value) {
  current = value;
}
const task = {
  run() {
    console.log("run");
  },
};
try {
  update(task);
} catch {
  current.run();
}
function update(value) {
  const previous = current;
  set(value);
  previous.run();
}
```

## prints {"mode":"minify"}: code

```
let current;function set(value){current=value}const task={run(){console.log("run")}};try{update(task)}catch{current.run()}function update(value){const previous=current;set(value);previous.run()}
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false}: code

```
let current;try{let previous=current;current={run(){console.log("run")}},previous.run()}catch{current.run()}
```

## prints {"mode":"copy"}: code

```
let current;
function set(value) {
	current = value;
}
const task = {
	run() { console.log("run"); }
};
try {
	update(task);
} catch {
	current.run();
}
function update(value) {
	const previous = current;
	set(value);
	previous.run();
}

```
