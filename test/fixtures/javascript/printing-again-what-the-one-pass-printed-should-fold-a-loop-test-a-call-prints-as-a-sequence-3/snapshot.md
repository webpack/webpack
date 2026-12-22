## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] name[50,51] ([51,52] )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] while[68,73] ([74,75] name[75,76] ([76,77] )[77,78] &&[79,81] name[82,83] ([83,84] )[84,85] )[85,86] name[87,88] ([88,89] )[89,90] ;[90,91] while[92,97] ([98,99] name[99,100] ([100,101] )[101,102] ||[103,105] name[106,107] ([107,108] )[108,109] )[109,110] name[111,112] ([112,113] )[113,114] ;[114,115] end=116
```

## parses: tree

```
Program[0,116] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=0 raw="0"
  body[1]: FunctionDeclaration[34,67]
    id: Identifier[43,44] name="n"
    body: BlockStatement[47,67]
      body[0]: ExpressionStatement[50,54]
        expression: CallExpression[50,53]
          callee: Identifier[50,51] name="h"
      body[1]: ReturnStatement[56,65]
        argument: Literal[63,64] value=1 raw="1"
  body[2]: WhileStatement[68,91]
    test: LogicalExpression[75,85] operator="&&"
      left: CallExpression[75,78]
        callee: Identifier[75,76] name="m"
      right: CallExpression[82,85]
        callee: Identifier[82,83] name="t"
    body: ExpressionStatement[87,91]
      expression: CallExpression[87,90]
        callee: Identifier[87,88] name="x"
  body[3]: WhileStatement[92,115]
    test: LogicalExpression[99,109] operator="||"
      left: CallExpression[99,102]
        callee: Identifier[99,100] name="n"
      right: CallExpression[106,109]
        callee: Identifier[106,107] name="t"
    body: ExpressionStatement[111,115]
      expression: CallExpression[111,114]
        callee: Identifier[111,112] name="y"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 0;
}
function n() {
  h();
  return 1;
}
while (m() && t()) x();
while (n() || t()) y();
```

## prints {"mode":"minify"}: code

```
function m(){g();return 0}function n(){h();return 1}while(m()&&t())x();while(n()||t())y();
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 0;
}
function n() {
	h();
	return 1;
}
while (m() && t()) x();
while (n() || t()) y();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
for(g();h(),1;)y();
```
