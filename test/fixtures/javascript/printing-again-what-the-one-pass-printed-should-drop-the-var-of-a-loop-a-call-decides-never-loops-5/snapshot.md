## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,31|29,30]="m" )[31,32] ;[32,33] return[35,41] num[42,43] ;[43,44] }[45,46] for[47,50] ([51,52] var[52,55] name[56,57] =[58,59] num[60,61] ;[61,62] name[63,64] ([64,65] )[65,66] ;[66,67] name[68,69] ++/--[69,71] )[71,72] name[73,80] .[80,81] name[81,84] ([84,85] name[85,86] )[86,87] ;[87,88] name[89,90] =[91,92] num[93,94] ;[94,95] name[96,103] .[103,104] name[104,107] ([107,108] string[108,113|109,112]="end" )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: FunctionDeclaration[0,46]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,46]
      body[0]: ExpressionStatement[16,33]
        expression: CallExpression[16,32]
          callee: MemberExpression[16,27]
            object: Identifier[16,23] name="console"
            property: Identifier[24,27] name="log"
          arguments: Literal[28,31] value="m" raw="\"m\""
      body[1]: ReturnStatement[35,44]
        argument: Literal[42,43] value=0 raw="0"
  body[1]: ForStatement[47,88]
    init: VariableDeclaration[52,61] kind="var"
      declarations: VariableDeclarator[56,61]
        id: Identifier[56,57] name="i"
        init: Literal[60,61] value=0 raw="0"
    test: CallExpression[63,66]
      callee: Identifier[63,64] name="m"
    update: UpdateExpression[68,71] operator="++"
      argument: Identifier[68,69] name="i"
    body: ExpressionStatement[73,88]
      expression: CallExpression[73,87]
        callee: MemberExpression[73,84]
          object: Identifier[73,80] name="console"
          property: Identifier[81,84] name="log"
        arguments: Identifier[85,86] name="i"
  body[2]: ExpressionStatement[89,95]
    expression: AssignmentExpression[89,94] operator="="
      left: Identifier[89,90] name="i"
      right: Literal[93,94] value=5 raw="5"
  body[3]: ExpressionStatement[96,115]
    expression: CallExpression[96,114]
      callee: MemberExpression[96,107]
        object: Identifier[96,103] name="console"
        property: Identifier[104,107] name="log"
      arguments: Literal[108,113] value="end" raw="\"end\""
```

## prints {"mode":"beautify"}: code

```
function m() {
  console.log("m");
  return 0;
}
for (var i = 0; m(); i++) console.log(i);
i = 5;
console.log("end");
```

## prints {"mode":"minify"}: code

```
function m(){console.log("m");return 0}for(var i=0;m();i++)console.log(i);i=5;console.log("end");
```

## prints {"mode":"copy"}: code

```
function m() {
	console.log("m");
	return 0;
}
for (var i = 0; m(); i++) console.log(i);
i = 5;
console.log("end");

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
var o=0;console.log("m"),console.log("end");
```
