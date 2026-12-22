## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] name[50,51] ([51,52] )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] function[68,76] name[77,78] ([78,79] )[79,80] {[81,82] name[84,85] ([85,86] )[86,87] ;[87,88] return[90,96] null[97,101] ;[101,102] }[103,104] name[105,106] ([106,107] name[107,108] ([108,109] )[109,110] &&[111,113] name[114,115] )[115,116] ;[116,117] name[118,119] ([119,120] name[120,121] ([121,122] )[122,123] ||[124,126] name[127,128] )[128,129] ;[129,130] name[131,132] ([132,133] name[133,134] ([134,135] )[135,136] ??[137,139] name[140,141] )[141,142] ;[142,143] end=144
```

## parses: tree

```
Program[0,144] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=1 raw="1"
  body[1]: FunctionDeclaration[34,67]
    id: Identifier[43,44] name="n"
    body: BlockStatement[47,67]
      body[0]: ExpressionStatement[50,54]
        expression: CallExpression[50,53]
          callee: Identifier[50,51] name="h"
      body[1]: ReturnStatement[56,65]
        argument: Literal[63,64] value=0 raw="0"
  body[2]: FunctionDeclaration[68,104]
    id: Identifier[77,78] name="p"
    body: BlockStatement[81,104]
      body[0]: ExpressionStatement[84,88]
        expression: CallExpression[84,87]
          callee: Identifier[84,85] name="k"
      body[1]: ReturnStatement[90,102]
        argument: Literal[97,101] raw="null"
  body[3]: ExpressionStatement[105,117]
    expression: CallExpression[105,116]
      callee: Identifier[105,106] name="f"
      arguments: LogicalExpression[107,115] operator="&&"
        left: CallExpression[107,110]
          callee: Identifier[107,108] name="m"
        right: Identifier[114,115] name="a"
  body[4]: ExpressionStatement[118,130]
    expression: CallExpression[118,129]
      callee: Identifier[118,119] name="f"
      arguments: LogicalExpression[120,128] operator="||"
        left: CallExpression[120,123]
          callee: Identifier[120,121] name="n"
        right: Identifier[127,128] name="b"
  body[5]: ExpressionStatement[131,143]
    expression: CallExpression[131,142]
      callee: Identifier[131,132] name="f"
      arguments: LogicalExpression[133,141] operator="??"
        left: CallExpression[133,136]
          callee: Identifier[133,134] name="p"
        right: Identifier[140,141] name="c"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 1;
}
function n() {
  h();
  return 0;
}
function p() {
  k();
  return null;
}
f(m() && a);
f(n() || b);
f(p() ?? c);
```

## prints {"mode":"minify"}: code

```
function m(){g();return 1}function n(){h();return 0}function p(){k();return null}f(m()&&a);f(n()||b);f(p()??c);
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 1;
}
function n() {
	h();
	return 0;
}
function p() {
	k();
	return null;
}
f(m() && a);
f(n() || b);
f(p() ?? c);

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
f((g(),a)),f((h(),b)),f((k(),c));
```
