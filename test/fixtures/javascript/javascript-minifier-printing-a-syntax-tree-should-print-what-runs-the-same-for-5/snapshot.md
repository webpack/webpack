## tokenizes: tokens

```
name[0,3] name[4,9] =[9,10] num[10,11] ;[11,12] function[12,20] name[21,27] ([27,28] )[28,29] {[29,30] name[30,35] _=[35,37] num[37,38] }[38,39] function[39,47] name[48,50] ([50,51] name[51,52] )[52,53] {[53,54] return[54,60] name[61,62] }[62,63] ([63,64] comment[64,79|66,77|64,66]/* name[80,82] ([82,83] name[83,89] )[89,90] )[90,91] ([91,92] )[92,93] ;[93,94] ([94,95] comment[95,110|97,108|95,97]/* name[111,113] ([113,114] name[114,120] )[120,121] )[121,122] .[122,123] name[123,127] ([127,128] )[128,129] ;[129,130] name[130,137] .[137,138] name[138,141] ([141,142] name[142,147] )[147,148] end=148
```

## parses: tree

```
Program[0,148] sourceType="module"
  body[0]: VariableDeclaration[0,12] kind="let"
    declarations: VariableDeclarator[4,11]
      id: Identifier[4,9] name="count"
      init: Literal[10,11] value=0 raw="0"
  body[1]: FunctionDeclaration[12,39]
    id: Identifier[21,27] name="invoke"
    body: BlockStatement[29,39]
      body: ExpressionStatement[30,38]
        expression: AssignmentExpression[30,38] operator="+="
          left: Identifier[30,35] name="count"
          right: Literal[37,38] value=1 raw="1"
  body[2]: FunctionDeclaration[39,63]
    id: Identifier[48,50] name="id"
    params: Identifier[51,52] name="v"
    body: BlockStatement[53,63]
      body: ReturnStatement[54,62]
        argument: Identifier[61,62] name="v"
  body[3]: ExpressionStatement[63,94]
    expression: CallExpression[63,93]
      callee: CallExpression[80,90]
        callee: Identifier[80,82] name="id"
        arguments: Identifier[83,89] name="invoke"
  body[4]: ExpressionStatement[94,130]
    expression: CallExpression[94,129]
      callee: MemberExpression[94,127]
        object: CallExpression[111,121]
          callee: Identifier[111,113] name="id"
          arguments: Identifier[114,120] name="invoke"
        property: Identifier[123,127] name="call"
  body[5]: ExpressionStatement[130,148]
    expression: CallExpression[130,148]
      callee: MemberExpression[130,141]
        object: Identifier[130,137] name="console"
        property: Identifier[138,141] name="log"
      arguments: Identifier[142,147] name="count"
```

## prints {"mode":"beautify"}: code

```
let count = 0;
function invoke() {
  count += 1;
}
function id(v) {
  return v;
}
id(invoke)();
id(invoke).call();
console.log(count);
```

## prints {"mode":"minify"}: code

```
let count=0;function invoke(){count+=1}function id(v){return v}id(invoke)();id(invoke).call();console.log(count);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false}: code

```
let count=0;function invoke(){count+=1}function id(n){return n}id(invoke)(),id(invoke).call(),console.log(count);
```

## prints {"mode":"copy"}: code

```
let count=0;function invoke(){count+=1}function id(v){return v}(/* @__PURE__ */ id(invoke))();(/* @__PURE__ */ id(invoke)).call();console.log(count)
```
