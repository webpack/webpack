## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] name[22,23] ([23,24] )[24,25] ;[25,26] return[28,34] num[35,36] ;[36,37] }[38,39] function[40,48] name[49,50] ([50,51] )[51,52] {[53,54] name[56,57] ([57,58] )[58,59] ;[59,60] return[62,68] num[69,70] ;[70,71] }[72,73] if[74,76] ([77,78] name[78,79] ([79,80] )[80,81] )[81,82] name[83,84] ([84,85] )[85,86] ;[86,87] else[88,92] name[93,94] ([94,95] )[95,96] ;[96,97] if[98,100] ([101,102] name[102,103] ([103,104] )[104,105] )[105,106] name[107,108] ([108,109] )[109,110] ;[110,111] end=112
```

## parses: tree

```
Program[0,112] sourceType="module"
  body[0]: FunctionDeclaration[0,39]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,39]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ExpressionStatement[22,26]
        expression: CallExpression[22,25]
          callee: Identifier[22,23] name="h"
      body[2]: ReturnStatement[28,37]
        argument: Literal[35,36] value=1 raw="1"
  body[1]: FunctionDeclaration[40,73]
    id: Identifier[49,50] name="n"
    body: BlockStatement[53,73]
      body[0]: ExpressionStatement[56,60]
        expression: CallExpression[56,59]
          callee: Identifier[56,57] name="k"
      body[1]: ReturnStatement[62,71]
        argument: Literal[69,70] value=0 raw="0"
  body[2]: IfStatement[74,97]
    test: CallExpression[78,81]
      callee: Identifier[78,79] name="m"
    consequent: ExpressionStatement[83,87]
      expression: CallExpression[83,86]
        callee: Identifier[83,84] name="x"
    alternate: ExpressionStatement[93,97]
      expression: CallExpression[93,96]
        callee: Identifier[93,94] name="y"
  body[3]: IfStatement[98,111]
    test: CallExpression[102,105]
      callee: Identifier[102,103] name="n"
    consequent: ExpressionStatement[107,111]
      expression: CallExpression[107,110]
        callee: Identifier[107,108] name="x"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  h();
  return 1;
}
function n() {
  k();
  return 0;
}
if (m()) x(); else y();
if (n()) x();
```

## prints {"mode":"minify"}: code

```
function m(){g();h();return 1}function n(){k();return 0}if(m())x();else y();if(n())x();
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	h();
	return 1;
}
function n() {
	k();
	return 0;
}
if (m()) x();
else y();
if (n()) x();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),h(),x(),k();
```
