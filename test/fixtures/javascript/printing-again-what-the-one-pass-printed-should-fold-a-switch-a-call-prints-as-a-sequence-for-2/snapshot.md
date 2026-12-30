## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] switch[34,40] ([41,42] name[42,43] ([43,44] )[44,45] )[45,46] {[47,48] case[50,54] num[55,56] :[56,57] name[60,61] ([61,62] )[62,63] ;[63,64] break[67,72] ;[72,73] default[75,82] :[82,83] name[86,87] ([87,88] )[88,89] ;[89,90] case[92,96] num[97,98] :[98,99] name[102,103] ([103,104] )[104,105] ;[105,106] break[109,114] ;[114,115] case[117,121] num[122,123] :[123,124] name[127,128] ([128,129] )[129,130] ;[130,131] }[132,133] name[134,135] ([135,136] )[136,137] ;[137,138] end=139
```

## parses: tree

```
Program[0,139] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=4 raw="4"
  body[1]: SwitchStatement[34,133]
    discriminant: CallExpression[42,45]
      callee: Identifier[42,43] name="m"
    cases[0]: SwitchCase[50,73]
      test: Literal[55,56] value=1 raw="1"
      consequent[0]: ExpressionStatement[60,64]
        expression: CallExpression[60,63]
          callee: Identifier[60,61] name="x"
      consequent[1]: BreakStatement[67,73]
    cases[1]: SwitchCase[75,90]
      consequent: ExpressionStatement[86,90]
        expression: CallExpression[86,89]
          callee: Identifier[86,87] name="q"
    cases[2]: SwitchCase[92,115]
      test: Literal[97,98] value=2 raw="2"
      consequent[0]: ExpressionStatement[102,106]
        expression: CallExpression[102,105]
          callee: Identifier[102,103] name="y"
      consequent[1]: BreakStatement[109,115]
    cases[3]: SwitchCase[117,131]
      test: Literal[122,123] value=3 raw="3"
      consequent: ExpressionStatement[127,131]
        expression: CallExpression[127,130]
          callee: Identifier[127,128] name="w"
  body[2]: ExpressionStatement[134,138]
    expression: CallExpression[134,137]
      callee: Identifier[134,135] name="k"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 4;
}
switch (m()) {
  case 1:
    x();
    break;
  default:
    q();
  case 2:
    y();
    break;
  case 3:
    w();
}
k();
```

## prints {"mode":"minify"}: code

```
function m(){g();return 4}switch(m()){case 1:x();break;default:q();case 2:y();break;case 3:w()}k();
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 4;
}
switch (m()) {
	case 1:
		x();
		break;
	default:
		q();
	case 2:
		y();
		break;
	case 3:
		w();
}
k();

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),q(),y(),k();
```
