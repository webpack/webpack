## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] switch[34,40] ([41,42] name[42,43] ([43,44] )[44,45] )[45,46] {[47,48] case[50,54] num[55,56] :[56,57] name[60,61] ([61,62] )[62,63] ;[63,64] break[67,72] ;[72,73] case[75,79] num[80,81] :[81,82] name[85,86] ([86,87] )[87,88] ;[88,89] break[92,97] ;[97,98] default[100,107] :[107,108] name[111,112] ([112,113] )[113,114] ;[114,115] }[116,117] end=118
```

## parses: tree

```
Program[0,118] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=2 raw="2"
  body[1]: SwitchStatement[34,117]
    discriminant: CallExpression[42,45]
      callee: Identifier[42,43] name="m"
    cases[0]: SwitchCase[50,73]
      test: Literal[55,56] value=1 raw="1"
      consequent[0]: ExpressionStatement[60,64]
        expression: CallExpression[60,63]
          callee: Identifier[60,61] name="x"
      consequent[1]: BreakStatement[67,73]
    cases[1]: SwitchCase[75,98]
      test: Literal[80,81] value=2 raw="2"
      consequent[0]: ExpressionStatement[85,89]
        expression: CallExpression[85,88]
          callee: Identifier[85,86] name="y"
      consequent[1]: BreakStatement[92,98]
    cases[2]: SwitchCase[100,115]
      consequent: ExpressionStatement[111,115]
        expression: CallExpression[111,114]
          callee: Identifier[111,112] name="z"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 2;
}
switch (m()) {
  case 1:
    x();
    break;
  case 2:
    y();
    break;
  default:
    z();
}
```

## prints {"mode":"minify"}: code

```
function m(){g();return 2}switch(m()){case 1:x();break;case 2:y();break;default:z()}
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 2;
}
switch (m()) {
	case 1:
		x();
		break;
	case 2:
		y();
		break;
	default:
		z();
}

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),y();
```
