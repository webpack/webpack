## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] name[30,34] )[34,35] {[36,37] const[39,44] name[45,50] =[51,52] name[53,57] ([57,58] )[58,59] ;[59,60] name[62,67] _=[68,70] name[71,76] ;[76,77] }[78,79] function[80,88] name[89,93] ([93,94] )[94,95] {[96,97] name[99,102] name[103,108] =[109,110] num[111,112] ;[112,113] return[115,121] num[122,123] ;[123,124] }[125,126] name[127,132] ([132,133] name[133,137] )[137,138] ;[138,139] name[140,147] .[147,148] name[148,151] ([151,152] name[152,157] )[157,158] ;[158,159] export[160,166] {[167,168] name[169,174] ,[174,175] name[176,180] }[181,182] ;[182,183] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=1 raw="1"
  body[1]: FunctionDeclaration[15,79]
    id: Identifier[24,29] name="apply"
    params: Identifier[30,34] name="read"
    body: BlockStatement[36,79]
      body[0]: VariableDeclaration[39,60] kind="const"
        declarations: VariableDeclarator[45,59]
          id: Identifier[45,50] name="delta"
          init: CallExpression[53,59]
            callee: Identifier[53,57] name="read"
      body[1]: ExpressionStatement[62,77]
        expression: AssignmentExpression[62,76] operator="+="
          left: Identifier[62,67] name="value"
          right: Identifier[71,76] name="delta"
  body[2]: FunctionDeclaration[80,126]
    id: Identifier[89,93] name="seed"
    body: BlockStatement[96,126]
      body[0]: VariableDeclaration[99,113] kind="let"
        declarations: VariableDeclarator[103,112]
          id: Identifier[103,108] name="value"
          init: Literal[111,112] value=8 raw="8"
      body[1]: ReturnStatement[115,124]
        argument: Literal[122,123] value=1 raw="1"
  body[3]: ExpressionStatement[127,139]
    expression: CallExpression[127,138]
      callee: Identifier[127,132] name="apply"
      arguments: Identifier[133,137] name="seed"
  body[4]: ExpressionStatement[140,159]
    expression: CallExpression[140,158]
      callee: MemberExpression[140,151]
        object: Identifier[140,147] name="console"
        property: Identifier[148,151] name="log"
      arguments: Identifier[152,157] name="value"
  body[5]: ExportNamedDeclaration[160,183]
    specifiers[0]: ExportSpecifier[169,174]
      local: Identifier[169,174] name="apply"
      exported: Identifier[169,174] name="apply"
    specifiers[1]: ExportSpecifier[176,180]
      local: Identifier[176,180] name="seed"
      exported: Identifier[176,180] name="seed"
```

## prints {"mode":"beautify"}: code

```
let value = 1;
function apply(read) {
  const delta = read();
  value += delta;
}
function seed() {
  let value = 8;
  return 1;
}
apply(seed);
console.log(value);
export { apply, seed };
```

## prints {"mode":"minify"}: code

```
let value=1;function apply(read){const delta=read();value+=delta}function seed(){let value=8;return 1}apply(seed);console.log(value);export{apply,seed};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
let value=1;function apply(read){let delta=read();value+=delta}function seed(){return 1}apply(seed),console.log(value);export{apply,seed};
```

## prints {"mode":"copy"}: code

```
let value = 1;
function apply(read) {
	const delta = read();
	value += delta;
}
function seed() {
	let value = 8;
	return 1;
}
apply(seed);
console.log(value);
export { apply, seed };

```
