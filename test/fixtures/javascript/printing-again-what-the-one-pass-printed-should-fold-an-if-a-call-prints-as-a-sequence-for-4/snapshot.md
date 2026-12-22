## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] name[29,30] ([30,31] )[31,32] ;[32,33] }[34,35] function[36,44] name[45,46] ([46,47] )[47,48] {[49,50] name[52,53] ([53,54] )[54,55] ;[55,56] return[58,64] name[65,66] ([66,67] )[67,68] ;[68,69] }[70,71] while[72,77] ([78,79] name[79,80] ([80,81] )[81,82] &&[83,85] name[86,87] ([87,88] )[88,89] )[89,90] name[91,92] ([92,93] )[93,94] ;[94,95] if[96,98] ([99,100] name[100,101] ([101,102] )[102,103] ||[104,106] name[107,108] ([108,109] )[109,110] )[110,111] name[112,113] ([113,114] )[114,115] ;[115,116] end=117
```

## parses: tree

```
Program[0,117] sourceType="module"
  body[0]: FunctionDeclaration[0,35]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,35]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,33]
        argument: CallExpression[29,32]
          callee: Identifier[29,30] name="t"
  body[1]: FunctionDeclaration[36,71]
    id: Identifier[45,46] name="n"
    body: BlockStatement[49,71]
      body[0]: ExpressionStatement[52,56]
        expression: CallExpression[52,55]
          callee: Identifier[52,53] name="h"
      body[1]: ReturnStatement[58,69]
        argument: CallExpression[65,68]
          callee: Identifier[65,66] name="t"
  body[2]: WhileStatement[72,95]
    test: LogicalExpression[79,89] operator="&&"
      left: CallExpression[79,82]
        callee: Identifier[79,80] name="m"
      right: CallExpression[86,89]
        callee: Identifier[86,87] name="t"
    body: ExpressionStatement[91,95]
      expression: CallExpression[91,94]
        callee: Identifier[91,92] name="x"
  body[3]: IfStatement[96,116]
    test: LogicalExpression[100,110] operator="||"
      left: CallExpression[100,103]
        callee: Identifier[100,101] name="n"
      right: CallExpression[107,110]
        callee: Identifier[107,108] name="t"
    consequent: ExpressionStatement[112,116]
      expression: CallExpression[112,115]
        callee: Identifier[112,113] name="y"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return t();
}
function n() {
  h();
  return t();
}
while (m() && t()) x();
if (n() || t()) y();
```

## prints {"mode":"minify"}: code

```
function m(){g();return t()}function n(){h();return t()}while(m()&&t())x();if(n()||t())y();
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return t();
}
function n() {
	h();
	return t();
}
while (m() && t()) x();
if (n() || t()) y();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
for(;g(),t()&&t();)x();if(h(),t()||t())y();
```
