## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] name[50,51] ([51,52] )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] if[68,70] ([71,72] name[72,73] ([73,74] )[74,75] )[75,76] {[77,78] name[80,81] ([81,82] )[82,83] ;[83,84] name[86,87] ([87,88] )[88,89] ;[89,90] }[91,92] else[93,97] {[98,99] name[101,102] ([102,103] )[103,104] ;[104,105] name[107,108] ([108,109] )[109,110] ;[110,111] }[112,113] if[114,116] ([117,118] name[118,119] ([119,120] )[120,121] )[121,122] {[123,124] name[126,127] ([127,128] )[128,129] ;[129,130] name[132,133] ([133,134] )[134,135] ;[135,136] }[137,138] else[139,143] {[144,145] name[147,148] ([148,149] )[149,150] ;[150,151] name[153,154] ([154,155] )[155,156] ;[156,157] }[158,159] end=160
```

## parses: tree

```
Program[0,160] sourceType="module"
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
  body[2]: IfStatement[68,113]
    test: CallExpression[72,75]
      callee: Identifier[72,73] name="m"
    consequent: BlockStatement[77,92]
      body[0]: ExpressionStatement[80,84]
        expression: CallExpression[80,83]
          callee: Identifier[80,81] name="x"
      body[1]: ExpressionStatement[86,90]
        expression: CallExpression[86,89]
          callee: Identifier[86,87] name="y"
    alternate: BlockStatement[98,113]
      body[0]: ExpressionStatement[101,105]
        expression: CallExpression[101,104]
          callee: Identifier[101,102] name="z"
      body[1]: ExpressionStatement[107,111]
        expression: CallExpression[107,110]
          callee: Identifier[107,108] name="w"
  body[3]: IfStatement[114,159]
    test: CallExpression[118,121]
      callee: Identifier[118,119] name="n"
    consequent: BlockStatement[123,138]
      body[0]: ExpressionStatement[126,130]
        expression: CallExpression[126,129]
          callee: Identifier[126,127] name="x"
      body[1]: ExpressionStatement[132,136]
        expression: CallExpression[132,135]
          callee: Identifier[132,133] name="y"
    alternate: BlockStatement[144,159]
      body[0]: ExpressionStatement[147,151]
        expression: CallExpression[147,150]
          callee: Identifier[147,148] name="z"
      body[1]: ExpressionStatement[153,157]
        expression: CallExpression[153,156]
          callee: Identifier[153,154] name="w"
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
if (m()) {
  x();
  y();
} else {
  z();
  w();
}
if (n()) {
  x();
  y();
} else {
  z();
  w();
}
```

## prints {"mode":"minify"}: code

```
function m(){g();return 1}function n(){h();return 0}if(m()){x();y()}else{z();w()}if(n()){x();y()}else{z();w()}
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
if (m()) {
	x();
	y();
} else {
	z();
	w();
}
if (n()) {
	x();
	y();
} else {
	z();
	w();
}

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),x(),y(),h(),z(),w();
```
