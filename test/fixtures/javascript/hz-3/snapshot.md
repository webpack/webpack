## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[14,15] )[15,16] {[17,18] name[20,27] .[27,28] name[28,31] ([31,32] name[32,33] ,[33,34] name[35,36] )[36,37] ;[37,38] }[39,40] function[41,49] name[50,51] ([51,52] name[52,53] )[53,54] {[55,56] var[58,61] name[62,63] =[64,65] ([66,67] name[67,76] [[76,77] num[77,78] ][78,79] =[80,81] num[82,83] )[83,84] ;[84,85] name[87,88] ([88,89] name[89,90] ,[90,91] name[92,93] )[93,94] ;[94,95] }[96,97] name[98,99] ([99,100] num[100,101] )[101,102] ;[102,103] function[104,112] name[113,114] ([114,115] name[115,116] )[116,117] {[118,119] var[121,124] name[125,126] =[127,128] ([129,130] name[130,139] .[139,140] name[140,146] =[147,148] num[149,150] )[150,151] ;[151,152] name[154,155] ([155,156] name[156,157] ,[157,158] name[159,160] )[160,161] ;[161,162] }[163,164] name[165,166] ([166,167] num[167,168] )[168,169] ;[169,170] end=171
```

## parses: tree

```
Program[0,171] sourceType="module"
  body[0]: FunctionDeclaration[0,40]
    id: Identifier[9,10] name="h"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[14,15] name="v"
    body: BlockStatement[17,40]
      body: ExpressionStatement[20,38]
        expression: CallExpression[20,37]
          callee: MemberExpression[20,31]
            object: Identifier[20,27] name="console"
            property: Identifier[28,31] name="log"
          arguments[0]: Identifier[32,33] name="a"
          arguments[1]: Identifier[35,36] name="v"
  body[1]: FunctionDeclaration[41,97]
    id: Identifier[50,51] name="f"
    params: Identifier[52,53] name="a"
    body: BlockStatement[55,97]
      body[0]: VariableDeclaration[58,85] kind="var"
        declarations: VariableDeclarator[62,84]
          id: Identifier[62,63] name="v"
          init: AssignmentExpression[67,83] operator="="
            left: MemberExpression[67,79] computed
              object: Identifier[67,76] name="arguments"
              property: Literal[77,78] value=0 raw="0"
            right: Literal[82,83] value=2 raw="2"
      body[1]: ExpressionStatement[87,95]
        expression: CallExpression[87,94]
          callee: Identifier[87,88] name="h"
          arguments[0]: Identifier[89,90] name="a"
          arguments[1]: Identifier[92,93] name="v"
  body[2]: ExpressionStatement[98,103]
    expression: CallExpression[98,102]
      callee: Identifier[98,99] name="f"
      arguments: Literal[100,101] value=1 raw="1"
  body[3]: FunctionDeclaration[104,164]
    id: Identifier[113,114] name="k"
    params: Identifier[115,116] name="a"
    body: BlockStatement[118,164]
      body[0]: VariableDeclaration[121,152] kind="var"
        declarations: VariableDeclarator[125,151]
          id: Identifier[125,126] name="v"
          init: AssignmentExpression[130,150] operator="="
            left: MemberExpression[130,146]
              object: Identifier[130,139] name="arguments"
              property: Identifier[140,146] name="length"
            right: Literal[149,150] value=2 raw="2"
      body[1]: ExpressionStatement[154,162]
        expression: CallExpression[154,161]
          callee: Identifier[154,155] name="h"
          arguments[0]: Identifier[156,157] name="a"
          arguments[1]: Identifier[159,160] name="v"
  body[4]: ExpressionStatement[165,170]
    expression: CallExpression[165,169]
      callee: Identifier[165,166] name="k"
      arguments: Literal[167,168] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
function h(a, v) {
  console.log(a, v);
}
function f(a) {
  var v = arguments[0] = 2;
  h(a, v);
}
f(1);
function k(a) {
  var v = arguments.length = 2;
  h(a, v);
}
k(1);
```

## prints {"mode":"minify"}: code

```
function h(a,v){console.log(a,v)}function f(a){var v=arguments[0]=2;h(a,v)}f(1);function k(a){var v=arguments.length=2;h(a,v)}k(1);
```

## prints {"mode":"minify","compress":{},"ecma":2020,"mangle":false}: code

```
function h(a,v){console.log(a,v)}function f(a){var v=arguments[0]=2;h(a,v)}f(1);function k(a){var v=arguments.length=2;h(a,v)}k(1);
```

## prints {"mode":"copy"}: code

```
function h(a, v) {
	console.log(a, v);
}
function f(a) {
	var v = (arguments[0] = 2);
	h(a, v);
}
f(1);
function k(a) {
	var v = (arguments.length = 2);
	h(a, v);
}
k(1);

```
