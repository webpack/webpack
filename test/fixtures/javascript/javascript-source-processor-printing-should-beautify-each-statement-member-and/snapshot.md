## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] ,[12,13] name[13,14] )[14,15] {[15,16] if[16,18] ([18,19] name[19,20] )[20,21] {[21,22] return[22,28] name[29,30] in[31,33] name[34,35] }[35,36] for[36,39] ([39,40] ;[40,41] ;[41,42] )[42,43] name[43,44] ([44,45] )[45,46] }[46,47] class[48,53] name[54,55] {[55,56] name[56,57] ([57,58] )[58,59] {[59,60] }[60,61] }[61,62] switch[63,69] ([69,70] name[70,71] )[71,72] {[72,73] case[73,77] num[78,79] :[79,80] name[80,81] ([81,82] )[82,83] ;[83,84] break[84,89] ;[89,90] case[90,94] num[95,96] :[96,97] name[97,98] ([98,99] )[99,100] ;[100,101] break[101,106] ;[106,107] default[107,114] :[114,115] name[115,116] ([116,117] )[117,118] }[118,119] const[120,125] name[126,127] =[127,128] {[128,129] name[129,130] :[130,131] num[131,132] ,[132,133] name[133,134] :[134,135] [[135,136] num[136,137] ,[137,138] num[138,139] ][139,140] }[140,141] ;[141,142] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: FunctionDeclaration[0,47]
    id: Identifier[9,10] name="f"
    params[0]: Identifier[11,12] name="a"
    params[1]: Identifier[13,14] name="b"
    body: BlockStatement[15,47]
      body[0]: IfStatement[16,36]
        test: Identifier[19,20] name="a"
        consequent: BlockStatement[21,36]
          body: ReturnStatement[22,35]
            argument: BinaryExpression[29,35] operator="in"
              left: Identifier[29,30] name="b"
              right: Identifier[34,35] name="a"
      body[1]: ForStatement[36,46]
        body: ExpressionStatement[43,46]
          expression: CallExpression[43,46]
            callee: Identifier[43,44] name="x"
  body[1]: ClassDeclaration[48,62]
    id: Identifier[54,55] name="A"
    body: ClassBody[55,62]
      body: MethodDefinition[56,61] kind="method"
        key: Identifier[56,57] name="m"
        value: FunctionExpression[57,61]
          body: BlockStatement[59,61]
  body[2]: SwitchStatement[63,119]
    discriminant: Identifier[70,71] name="x"
    cases[0]: SwitchCase[73,90]
      test: Literal[78,79] value=1 raw="1"
      consequent[0]: ExpressionStatement[80,84]
        expression: CallExpression[80,83]
          callee: Identifier[80,81] name="y"
      consequent[1]: BreakStatement[84,90]
    cases[1]: SwitchCase[90,107]
      test: Literal[95,96] value=2 raw="2"
      consequent[0]: ExpressionStatement[97,101]
        expression: CallExpression[97,100]
          callee: Identifier[97,98] name="w"
      consequent[1]: BreakStatement[101,107]
    cases[2]: SwitchCase[107,118]
      consequent: ExpressionStatement[115,118]
        expression: CallExpression[115,118]
          callee: Identifier[115,116] name="z"
  body[3]: VariableDeclaration[120,142] kind="const"
    declarations: VariableDeclarator[126,141]
      id: Identifier[126,127] name="o"
      init: ObjectExpression[128,141]
        properties[0]: Property[129,132] kind="init"
          key: Identifier[129,130] name="a"
          value: Literal[131,132] value=1 raw="1"
        properties[1]: Property[133,140] kind="init"
          key: Identifier[133,134] name="b"
          value: ArrayExpression[135,140]
            elements[0]: Literal[136,137] value=2 raw="2"
            elements[1]: Literal[138,139] value=3 raw="3"
```

## prints {"mode":"beautify"}: code

```
function f(a, b) {
  if (a) {
    return b in a;
  }
  for (;;) x();
}
class A {
  m() {}
}
switch (x) {
  case 1:
    y();
    break;
  case 2:
    w();
    break;
  default:
    z();
}
const o = { a: 1, b: [2, 3] };
```

## prints {"mode":"minify"}: code

```
function f(a,b){if(a){return b in a}for(;;)x()}class A{m(){}}switch(x){case 1:y();break;case 2:w();break;default:z()}const o={a:1,b:[2,3]};
```

## prints {"mode":"beautify","compress":{},"mangle":{}}: code

```
function f(a, c) {
  if (a) return c in a;
  for (;;) x();
}
class A {
  m() {}
}
switch (x) {
  case 1:
    y();
    break;
  case 2:
    w();
    break;
  default:
    z();
}
const o = { a: 1, b: [2, 3] };
```

## prints {"mode":"copy"}: code

```
function f(a,b){if(a){return b in a}for(;;)x()} class A{m(){}} switch(x){case 1:y();break;case 2:w();break;default:z()} const o={a:1,b:[2,3]};
```
