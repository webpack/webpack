## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] name[30,34] )[34,35] {[36,37] const[39,44] name[45,50] =[51,52] name[53,57] ([57,58] )[58,59] ;[59,60] name[62,67] _=[68,70] name[71,76] ;[76,77] }[78,79] function[80,88] name[89,93] ([93,94] )[94,95] {[96,97] name[99,104] =[105,106] num[107,108] ;[108,109] return[111,117] ++/--[118,120] name[120,125] ;[125,126] }[127,128] name[129,134] ([134,135] name[135,139] )[139,140] ;[140,141] name[142,149] .[149,150] name[150,153] ([153,154] name[154,159] )[159,160] ;[160,161] export[162,168] {[169,170] name[171,176] ,[176,177] name[178,182] }[183,184] ;[184,185] end=186
```

## parses: tree

```
Program[0,186] sourceType="module"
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
  body[2]: FunctionDeclaration[80,128]
    id: Identifier[89,93] name="seed"
    body: BlockStatement[96,128]
      body[0]: ExpressionStatement[99,109]
        expression: AssignmentExpression[99,108] operator="="
          left: Identifier[99,104] name="value"
          right: Literal[107,108] value=8 raw="8"
      body[1]: ReturnStatement[111,126]
        argument: UpdateExpression[118,125] prefix operator="++"
          argument: Identifier[120,125] name="value"
  body[3]: ExpressionStatement[129,141]
    expression: CallExpression[129,140]
      callee: Identifier[129,134] name="apply"
      arguments: Identifier[135,139] name="seed"
  body[4]: ExpressionStatement[142,161]
    expression: CallExpression[142,160]
      callee: MemberExpression[142,153]
        object: Identifier[142,149] name="console"
        property: Identifier[150,153] name="log"
      arguments: Identifier[154,159] name="value"
  body[5]: ExportNamedDeclaration[162,185]
    specifiers[0]: ExportSpecifier[171,176]
      local: Identifier[171,176] name="apply"
      exported: Identifier[171,176] name="apply"
    specifiers[1]: ExportSpecifier[178,182]
      local: Identifier[178,182] name="seed"
      exported: Identifier[178,182] name="seed"
```

## prints {"mode":"beautify"}: code

```
let value = 1;
function apply(read) {
  const delta = read();
  value += delta;
}
function seed() {
  value = 8;
  return ++value;
}
apply(seed);
console.log(value);
export { apply, seed };
```

## prints {"mode":"minify"}: code

```
let value=1;function apply(read){const delta=read();value+=delta}function seed(){value=8;return++value}apply(seed);console.log(value);export{apply,seed};
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":true}: code

```
let value=1;function apply(read){let delta=read();value+=delta}function seed(){return value=8,++value}apply(seed),console.log(value);export{apply,seed};
```

## prints {"mode":"copy"}: code

```
let value = 1;
function apply(read) {
	const delta = read();
	value += delta;
}
function seed() {
	value = 8;
	return ++value;
}
apply(seed);
console.log(value);
export { apply, seed };

```
