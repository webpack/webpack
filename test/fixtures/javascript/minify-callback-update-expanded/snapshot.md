## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,29] ([29,30] name[30,34] )[34,35] {[36,37] const[39,44] name[45,50] =[51,52] name[53,57] ([57,58] )[58,59] ;[59,60] name[62,67] =[68,69] name[70,75] +/-[76,77] name[78,83] ;[83,84] }[85,86] function[87,95] name[96,100] ([100,101] )[101,102] {[103,104] name[106,111] =[112,113] num[114,115] ;[115,116] return[118,124] num[125,126] ;[126,127] }[128,129] name[130,135] ([135,136] name[136,140] )[140,141] ;[141,142] name[143,150] .[150,151] name[151,154] ([154,155] name[155,160] )[160,161] ;[161,162] end=163
```

## parses: tree

```
Program[0,163] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="let"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="value"
      init: Literal[12,13] value=1 raw="1"
  body[1]: FunctionDeclaration[15,86]
    id: Identifier[24,29] name="apply"
    params: Identifier[30,34] name="read"
    body: BlockStatement[36,86]
      body[0]: VariableDeclaration[39,60] kind="const"
        declarations: VariableDeclarator[45,59]
          id: Identifier[45,50] name="delta"
          init: CallExpression[53,59]
            callee: Identifier[53,57] name="read"
      body[1]: ExpressionStatement[62,84]
        expression: AssignmentExpression[62,83] operator="="
          left: Identifier[62,67] name="value"
          right: BinaryExpression[70,83] operator="-"
            left: Identifier[70,75] name="value"
            right: Identifier[78,83] name="delta"
  body[2]: FunctionDeclaration[87,129]
    id: Identifier[96,100] name="seed"
    body: BlockStatement[103,129]
      body[0]: ExpressionStatement[106,116]
        expression: AssignmentExpression[106,115] operator="="
          left: Identifier[106,111] name="value"
          right: Literal[114,115] value=8 raw="8"
      body[1]: ReturnStatement[118,127]
        argument: Literal[125,126] value=1 raw="1"
  body[3]: ExpressionStatement[130,142]
    expression: CallExpression[130,141]
      callee: Identifier[130,135] name="apply"
      arguments: Identifier[136,140] name="seed"
  body[4]: ExpressionStatement[143,162]
    expression: CallExpression[143,161]
      callee: MemberExpression[143,154]
        object: Identifier[143,150] name="console"
        property: Identifier[151,154] name="log"
      arguments: Identifier[155,160] name="value"
```

## prints {"mode":"beautify"}: code

```
let value = 1;
function apply(read) {
  const delta = read();
  value = value - delta;
}
function seed() {
  value = 8;
  return 1;
}
apply(seed);
console.log(value);
```

## prints {"mode":"minify"}: code

```
let value=1;function apply(read){const delta=read();value=value-delta}function seed(){value=8;return 1}apply(seed);console.log(value);
```

## prints {"mode":"minify","compress":{"toplevel":true},"mangle":false,"module":false}: code

```
console.log(7);
```

## prints {"mode":"copy"}: code

```
let value = 1;
function apply(read) {
	const delta = read();
	value = value - delta;
}
function seed() {
	value = 8;
	return 1;
}
apply(seed);
console.log(value);

```
