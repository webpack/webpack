## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] ;[13,14] function[15,23] name[24,28] ([28,29] )[29,30] {[31,32] name[34,39] ++/--[39,41] ;[41,42] return[44,50] {[51,52] name[53,58] :[58,59] name[60,65] }[66,67] ;[67,68] }[69,70] var[71,74] name[75,82] ;[82,83] name[84,91] ==/!=/===/!==[92,94] null[95,99] ?[100,101] name[102,109] :[110,111] ([112,113] name[113,120] =[121,122] name[123,127] ([127,128] )[128,129] )[129,130] ;[130,131] name[132,139] ==/!=/===/!==[140,142] null[143,147] ?[148,149] name[150,157] :[158,159] ([160,161] name[161,168] =[169,170] name[171,175] ([175,176] )[176,177] )[177,178] ;[178,179] name[180,187] .[187,188] name[188,191] ([191,192] name[192,199] .[199,200] name[200,205] ,[205,206] name[207,212] )[212,213] ;[213,214] end=215
```

## parses: tree

```
Program[0,215] sourceType="module"
  body[0]: VariableDeclaration[0,14] kind="var"
    declarations: VariableDeclarator[4,13]
      id: Identifier[4,9] name="calls"
      init: Literal[12,13] value=0 raw="0"
  body[1]: FunctionDeclaration[15,70]
    id: Identifier[24,28] name="make"
    body: BlockStatement[31,70]
      body[0]: ExpressionStatement[34,42]
        expression: UpdateExpression[34,41] operator="++"
          argument: Identifier[34,39] name="calls"
      body[1]: ReturnStatement[44,68]
        argument: ObjectExpression[51,67]
          properties: Property[53,65] kind="init"
            key: Identifier[53,58] name="calls"
            value: Identifier[60,65] name="calls"
  body[2]: VariableDeclaration[71,83] kind="var"
    declarations: VariableDeclarator[75,82]
      id: Identifier[75,82] name="failure"
  body[3]: ExpressionStatement[84,131]
    expression: ConditionalExpression[84,130]
      test: BinaryExpression[84,99] operator="!="
        left: Identifier[84,91] name="failure"
        right: Literal[95,99] raw="null"
      consequent: Identifier[102,109] name="failure"
      alternate: AssignmentExpression[113,129] operator="="
        left: Identifier[113,120] name="failure"
        right: CallExpression[123,129]
          callee: Identifier[123,127] name="make"
  body[4]: ExpressionStatement[132,179]
    expression: ConditionalExpression[132,178]
      test: BinaryExpression[132,147] operator="!="
        left: Identifier[132,139] name="failure"
        right: Literal[143,147] raw="null"
      consequent: Identifier[150,157] name="failure"
      alternate: AssignmentExpression[161,177] operator="="
        left: Identifier[161,168] name="failure"
        right: CallExpression[171,177]
          callee: Identifier[171,175] name="make"
  body[5]: ExpressionStatement[180,214]
    expression: CallExpression[180,213]
      callee: MemberExpression[180,191]
        object: Identifier[180,187] name="console"
        property: Identifier[188,191] name="log"
      arguments[0]: MemberExpression[192,205]
        object: Identifier[192,199] name="failure"
        property: Identifier[200,205] name="calls"
      arguments[1]: Identifier[207,212] name="calls"
```

## prints {"mode":"beautify"}: code

```
var calls = 0;
function make() {
  calls++;
  return { calls: calls };
}
var failure;
failure != null ? failure : failure = make();
failure != null ? failure : failure = make();
console.log(failure.calls, calls);
```

## prints {"mode":"minify"}: code

```
var calls=0;function make(){calls++;return{calls:calls}}var failure;failure!=null?failure:failure=make();failure!=null?failure:failure=make();console.log(failure.calls,calls);
```

## prints {"mode":"minify","compress":{"ecma":2020},"mangle":{},"ecma":2020}: code

```
var calls=0,failure;function make(){return calls++,{calls}}failure??(failure=make()),failure??(failure=make()),console.log(failure.calls,calls);
```

## prints {"mode":"copy"}: code

```
var calls = 0;
function make() {
	calls++;
	return { calls: calls };
}
var failure;
failure != null ? failure : (failure = make());
failure != null ? failure : (failure = make());
console.log(failure.calls, calls);

```
