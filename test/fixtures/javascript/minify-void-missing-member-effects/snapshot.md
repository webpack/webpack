## tokenizes: tokens

```
name[0,3] name[4,9] =[10,11] [[12,13] ][13,14] ;[14,15] function[16,24] name[25,29] ([29,30] )[30,31] {[32,33] name[35,40] .[40,41] name[41,45] ([45,46] string[46,52|47,51]="item" )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] name[68,75] .[75,76] name[76,79] ([79,80] [[80,81] name[81,85] ([85,86] )[86,87] ][87,88] .[88,89] name[89,96] +/-[97,98] num[99,100] ,[100,101] name[102,107] .[107,108] name[108,112] ([112,113] )[113,114] )[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: VariableDeclaration[0,15] kind="let"
    declarations: VariableDeclarator[4,14]
      id: Identifier[4,9] name="trace"
      init: ArrayExpression[12,14]
  body[1]: FunctionDeclaration[16,67]
    id: Identifier[25,29] name="side"
    body: BlockStatement[32,67]
      body[0]: ExpressionStatement[35,54]
        expression: CallExpression[35,53]
          callee: MemberExpression[35,45]
            object: Identifier[35,40] name="trace"
            property: Identifier[41,45] name="push"
          arguments: Literal[46,52] value="item" raw="\"item\""
      body[1]: ReturnStatement[56,65]
        argument: Literal[63,64] value=2 raw="2"
  body[2]: ExpressionStatement[68,116]
    expression: CallExpression[68,115]
      callee: MemberExpression[68,79]
        object: Identifier[68,75] name="console"
        property: Identifier[76,79] name="log"
      arguments[0]: BinaryExpression[80,100] operator="+"
        left: MemberExpression[80,96]
          object: ArrayExpression[80,88]
            elements: CallExpression[81,87]
              callee: Identifier[81,85] name="side"
          property: Identifier[89,96] name="missing"
        right: Literal[99,100] value=1 raw="1"
      arguments[1]: CallExpression[102,114]
        callee: MemberExpression[102,112]
          object: Identifier[102,107] name="trace"
          property: Identifier[108,112] name="join"
```

## prints {"mode":"beautify"}: code

```
let trace = [];
function side() {
  trace.push("item");
  return 2;
}
console.log([side()].missing + 1, trace.join());
```

## prints {"mode":"minify"}: code

```
let trace=[];function side(){trace.push("item");return 2}console.log([side()].missing+1,trace.join());
```

## prints {"mode":"minify","compress":{"toplevel":true}}: code

```
let trace=[];console.log(void trace.push("item")+1,trace.join());
```

## prints {"mode":"copy"}: code

```
let trace = [];
function side() {
	trace.push("item");
	return 2;
}
console.log([side()].missing + 1, trace.join());

```
