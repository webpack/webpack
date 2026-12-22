## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] name[50,51] ([51,52] )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] function[68,76] name[77,78] ([78,79] )[79,80] {[81,82] name[84,85] ([85,86] )[86,87] ;[87,88] return[90,96] num[97,98] ;[98,99] }[100,101] while[102,107] ([108,109] name[109,110] ([110,111] )[111,112] )[112,113] name[114,115] ([115,116] )[116,117] ;[117,118] for[119,122] ([123,124] ;[124,125] name[126,127] ([127,128] )[128,129] ;[129,130] )[131,132] name[133,134] ([134,135] )[135,136] ;[136,137] do[138,140] name[141,142] ([142,143] )[143,144] ;[144,145] while[146,151] ([152,153] name[153,154] ([154,155] )[155,156] )[156,157] ;[157,158] end=159
```

## parses: tree

```
Program[0,159] sourceType="module"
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
  body[2]: FunctionDeclaration[68,101]
    id: Identifier[77,78] name="o"
    body: BlockStatement[81,101]
      body[0]: ExpressionStatement[84,88]
        expression: CallExpression[84,87]
          callee: Identifier[84,85] name="k"
      body[1]: ReturnStatement[90,99]
        argument: Literal[97,98] value=0 raw="0"
  body[3]: WhileStatement[102,118]
    test: CallExpression[109,112]
      callee: Identifier[109,110] name="m"
    body: ExpressionStatement[114,118]
      expression: CallExpression[114,117]
        callee: Identifier[114,115] name="x"
  body[4]: ForStatement[119,137]
    test: CallExpression[126,129]
      callee: Identifier[126,127] name="n"
    body: ExpressionStatement[133,137]
      expression: CallExpression[133,136]
        callee: Identifier[133,134] name="y"
  body[5]: DoWhileStatement[138,158]
    body: ExpressionStatement[141,145]
      expression: CallExpression[141,144]
        callee: Identifier[141,142] name="z"
    test: CallExpression[153,156]
      callee: Identifier[153,154] name="o"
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
function o() {
  k();
  return 0;
}
while (m()) x();
for (;n();) y();
do {
  z();
} while (o());
```

## prints {"mode":"minify"}: code

```
function m(){g();return 1}function n(){h();return 0}function o(){k();return 0}while(m())x();for(;n();)y();do{z()}while(o());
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
function o() {
	k();
	return 0;
}
while (m()) x();
for (; n(); ) y();
do z();
while (o());

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
for(;g(),1;)x();h();do{z()}while(k(),0);
```
