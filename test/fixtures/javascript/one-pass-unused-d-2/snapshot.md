## tokenizes: tokens

```
name[0,1] =[2,3] !/~[4,5] num[5,6] &&[7,9] ([10,11] name[11,12] ?[13,14] num[15,16] :[17,18] num[19,20] )[20,21] ;[21,22] var[23,26] name[27,28] =[29,30] !/~[31,32] num[32,33] &&[34,36] ([37,38] name[38,39] ?[40,41] num[42,43] :[44,45] num[46,47] )[47,48] ;[48,49] function[50,58] name[59,60] ([60,61] )[61,62] {[63,64] return[65,71] !/~[72,73] num[73,74] &&[75,77] ([78,79] name[79,80] ?[81,82] num[83,84] :[85,86] num[87,88] )[88,89] ;[89,90] }[91,92] name[93,94] =[95,96] ([97,98] name[98,99] ?[100,101] num[102,103] :[104,105] num[106,107] )[107,108] ||[109,111] num[112,113] ;[113,114] for[115,118] ([119,120] var[120,123] name[124,125] =[126,127] !/~[128,129] num[129,130] &&[131,133] ([134,135] name[135,136] in[137,139] name[140,141] ?[142,143] num[144,145] :[146,147] num[148,149] )[149,150] ;[150,151] name[152,153] ;[153,154] )[155,156] name[157,158] ([158,159] )[159,160] ;[160,161] end=162
```

## parses: tree

```
Program[0,162] sourceType="module"
  body[0]: ExpressionStatement[0,22]
    expression: AssignmentExpression[0,21] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[4,21] operator="&&"
        left: UnaryExpression[4,6] prefix operator="!"
          argument: Literal[5,6] value=0 raw="0"
        right: ConditionalExpression[11,20]
          test: Identifier[11,12] name="a"
          consequent: Literal[15,16] value=1 raw="1"
          alternate: Literal[19,20] value=2 raw="2"
  body[1]: VariableDeclaration[23,49] kind="var"
    declarations: VariableDeclarator[27,48]
      id: Identifier[27,28] name="y"
      init: LogicalExpression[31,48] operator="&&"
        left: UnaryExpression[31,33] prefix operator="!"
          argument: Literal[32,33] value=0 raw="0"
        right: ConditionalExpression[38,47]
          test: Identifier[38,39] name="b"
          consequent: Literal[42,43] value=1 raw="1"
          alternate: Literal[46,47] value=2 raw="2"
  body[2]: FunctionDeclaration[50,92]
    id: Identifier[59,60] name="f"
    body: BlockStatement[63,92]
      body: ReturnStatement[65,90]
        argument: LogicalExpression[72,89] operator="&&"
          left: UnaryExpression[72,74] prefix operator="!"
            argument: Literal[73,74] value=0 raw="0"
          right: ConditionalExpression[79,88]
            test: Identifier[79,80] name="c"
            consequent: Literal[83,84] value=1 raw="1"
            alternate: Literal[87,88] value=2 raw="2"
  body[3]: ExpressionStatement[93,114]
    expression: AssignmentExpression[93,113] operator="="
      left: Identifier[93,94] name="z"
      right: LogicalExpression[97,113] operator="||"
        left: ConditionalExpression[98,107]
          test: Identifier[98,99] name="a"
          consequent: Literal[102,103] value=1 raw="1"
          alternate: Literal[106,107] value=1 raw="1"
        right: Literal[112,113] value=2 raw="2"
  body[4]: ForStatement[115,161]
    init: VariableDeclaration[120,150] kind="var"
      declarations: VariableDeclarator[124,150]
        id: Identifier[124,125] name="i"
        init: LogicalExpression[128,150] operator="&&"
          left: UnaryExpression[128,130] prefix operator="!"
            argument: Literal[129,130] value=0 raw="0"
          right: ConditionalExpression[135,149]
            test: BinaryExpression[135,141] operator="in"
              left: Identifier[135,136] name="a"
              right: Identifier[140,141] name="b"
            consequent: Literal[144,145] value=1 raw="1"
            alternate: Literal[148,149] value=2 raw="2"
    test: Identifier[152,153] name="i"
    body: ExpressionStatement[157,161]
      expression: CallExpression[157,160]
        callee: Identifier[157,158] name="f"
```

## prints {"mode":"beautify"}: code

```
x = !0 && (a ? 1 : 2);
var y = !0 && (b ? 1 : 2);
function f() {
  return !0 && (c ? 1 : 2);
}
z = (a ? 1 : 1) || 2;
for (var i = (!0 && (a in b ? 1 : 2)); i;) f();
```

## prints {"mode":"minify"}: code

```
x=!0&&(a?1:2);var y=!0&&(b?1:2);function f(){return!0&&(c?1:2)}z=(a?1:1)||2;for(var i=(!0&&(a in b?1:2));i;)f();
```

## prints {"mode":"minify","compress":{"ecma":2020},"ecma":2020,"mangle":false}: code

```
x=a?1:2;var y=b?1:2;function f(){return c?1:2}z=(a,1);for(var i=(a in b?1:2);i;)f();
```

## prints {"mode":"copy"}: code

```
x = !0 && (a ? 1 : 2);
var y = !0 && (b ? 1 : 2);
function f() { return !0 && (c ? 1 : 2); }
z = (a ? 1 : 1) || 2;
for (var i = !0 && (a in b ? 1 : 2); i; ) f();

```
