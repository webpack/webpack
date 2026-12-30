## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] name[16,17] ([17,18] )[18,19] ;[19,20] return[22,28] num[29,30] ;[30,31] }[32,33] function[34,42] name[43,44] ([44,45] )[45,46] {[47,48] name[50,51] ([51,52] )[52,53] ;[53,54] return[56,62] num[63,64] ;[64,65] }[66,67] switch[68,74] ([75,76] name[76,77] ([77,78] )[78,79] )[79,80] {[81,82] case[84,88] num[89,90] :[90,91] name[94,95] ([95,96] )[96,97] ;[97,98] case[100,104] num[105,106] :[106,107] name[110,111] ([111,112] )[112,113] ;[113,114] case[116,120] num[121,122] :[122,123] name[126,127] ([127,128] )[128,129] ;[129,130] }[131,132] switch[133,139] ([140,141] name[141,142] ([142,143] )[143,144] )[144,145] {[146,147] case[149,153] num[154,155] :[155,156] name[159,160] ([160,161] )[161,162] ;[162,163] break[166,171] ;[171,172] case[174,178] num[179,180] :[180,181] name[184,185] ([185,186] )[186,187] ;[187,188] }[189,190] end=191
```

## parses: tree

```
Program[0,191] sourceType="module"
  body[0]: FunctionDeclaration[0,33]
    id: Identifier[9,10] name="m"
    body: BlockStatement[13,33]
      body[0]: ExpressionStatement[16,20]
        expression: CallExpression[16,19]
          callee: Identifier[16,17] name="g"
      body[1]: ReturnStatement[22,31]
        argument: Literal[29,30] value=2 raw="2"
  body[1]: FunctionDeclaration[34,67]
    id: Identifier[43,44] name="n"
    body: BlockStatement[47,67]
      body[0]: ExpressionStatement[50,54]
        expression: CallExpression[50,53]
          callee: Identifier[50,51] name="h"
      body[1]: ReturnStatement[56,65]
        argument: Literal[63,64] value=1 raw="1"
  body[2]: SwitchStatement[68,132]
    discriminant: CallExpression[76,79]
      callee: Identifier[76,77] name="m"
    cases[0]: SwitchCase[84,98]
      test: Literal[89,90] value=1 raw="1"
      consequent: ExpressionStatement[94,98]
        expression: CallExpression[94,97]
          callee: Identifier[94,95] name="x"
    cases[1]: SwitchCase[100,114]
      test: Literal[105,106] value=2 raw="2"
      consequent: ExpressionStatement[110,114]
        expression: CallExpression[110,113]
          callee: Identifier[110,111] name="y"
    cases[2]: SwitchCase[116,130]
      test: Literal[121,122] value=3 raw="3"
      consequent: ExpressionStatement[126,130]
        expression: CallExpression[126,129]
          callee: Identifier[126,127] name="z"
  body[3]: SwitchStatement[133,190]
    discriminant: CallExpression[141,144]
      callee: Identifier[141,142] name="n"
    cases[0]: SwitchCase[149,172]
      test: Literal[154,155] value=1 raw="1"
      consequent[0]: ExpressionStatement[159,163]
        expression: CallExpression[159,162]
          callee: Identifier[159,160] name="w"
      consequent[1]: BreakStatement[166,172]
    cases[1]: SwitchCase[174,188]
      test: Literal[179,180] value=1 raw="1"
      consequent: ExpressionStatement[184,188]
        expression: CallExpression[184,187]
          callee: Identifier[184,185] name="q"
```

## prints {"mode":"beautify"}: code

```
function m() {
  g();
  return 2;
}
function n() {
  h();
  return 1;
}
switch (m()) {
  case 1:
    x();
  case 2:
    y();
  case 3:
    z();
}
switch (n()) {
  case 1:
    w();
    break;
  case 1:
    q();
}
```

## prints {"mode":"minify"}: code

```
function m(){g();return 2}function n(){h();return 1}switch(m()){case 1:x();case 2:y();case 3:z()}switch(n()){case 1:w();break;case 1:q()}
```

## prints {"mode":"copy"}: code

```
function m() {
	g();
	return 2;
}
function n() {
	h();
	return 1;
}
switch (m()) {
	case 1:
		x();
	case 2:
		y();
	case 3:
		z();
}
switch (n()) {
	case 1:
		w();
		break;
	case 1:
		q();
}

```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","toplevel":true}: code

```
g(),y(),z(),h(),w();
```
