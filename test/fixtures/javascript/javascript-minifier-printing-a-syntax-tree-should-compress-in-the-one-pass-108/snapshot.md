## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] name[11,12] )[12,13] {[13,14] var[15,18] name[19,20] =[21,22] num[23,24] ;[24,25] if[26,28] ([29,30] !/~[30,31] num[31,32] )[32,33] name[34,35] =[36,37] name[38,39] ;[39,40] if[41,43] ([44,45] num[45,46] )[46,47] {[48,49] var[50,53] name[54,55] =[56,57] num[58,59] }[60,61] if[62,64] ([65,66] false[66,71] )[71,72] {[73,74] function[75,83] name[84,85] ([85,86] )[86,87] {[87,88] }[88,89] name[90,91] ([91,92] )[92,93] }[94,95] const[96,101] name[102,103] =[104,105] false[106,111] ;[111,112] if[113,115] ([116,117] name[117,118] )[118,119] name[120,121] ([121,122] )[122,123] ;[123,124] if[125,127] ([128,129] !/~[129,130] num[130,131] )[131,132] name[133,134] ([134,135] )[135,136] ;[136,137] else[138,142] name[143,144] ([144,145] )[145,146] ;[146,147] if[148,150] ([151,152] num[152,153] )[153,154] name[155,156] ([156,157] comment[157,165|159,163|157,159]/* num[166,167] )[167,168] ;[168,169] return[170,176] name[177,178] +/-[179,180] name[181,182] }[183,184] end=184
```

## parses: tree

```
Program[0,184] sourceType="module"
  body: FunctionDeclaration[0,184]
    id: Identifier[9,10] name="f"
    params: Identifier[11,12] name="a"
    body: BlockStatement[13,184]
      body[0]: VariableDeclaration[15,25] kind="var"
        declarations: VariableDeclarator[19,24]
          id: Identifier[19,20] name="m"
          init: Literal[23,24] value=1 raw="1"
      body[1]: IfStatement[26,40]
        test: UnaryExpression[30,32] prefix operator="!"
          argument: Literal[31,32] value=1 raw="1"
        consequent: ExpressionStatement[34,40]
          expression: AssignmentExpression[34,39] operator="="
            left: Identifier[34,35] name="m"
            right: Identifier[38,39] name="a"
      body[2]: IfStatement[41,61]
        test: Literal[45,46] value=0 raw="0"
        consequent: BlockStatement[48,61]
          body: VariableDeclaration[50,59] kind="var"
            declarations: VariableDeclarator[54,59]
              id: Identifier[54,55] name="v"
              init: Literal[58,59] value=1 raw="1"
      body[3]: IfStatement[62,95]
        test: Literal[66,71] value=false raw="false"
        consequent: BlockStatement[73,95]
          body[0]: FunctionDeclaration[75,89]
            id: Identifier[84,85] name="q"
            body: BlockStatement[87,89]
          body[1]: ExpressionStatement[90,93]
            expression: CallExpression[90,93]
              callee: Identifier[90,91] name="q"
      body[4]: VariableDeclaration[96,112] kind="const"
        declarations: VariableDeclarator[102,111]
          id: Identifier[102,103] name="D"
          init: Literal[106,111] value=false raw="false"
      body[5]: IfStatement[113,124]
        test: Identifier[117,118] name="D"
        consequent: ExpressionStatement[120,124]
          expression: CallExpression[120,123]
            callee: Identifier[120,121] name="g"
      body[6]: IfStatement[125,147]
        test: UnaryExpression[129,131] prefix operator="!"
          argument: Literal[130,131] value=1 raw="1"
        consequent: ExpressionStatement[133,137]
          expression: CallExpression[133,136]
            callee: Identifier[133,134] name="x"
        alternate: ExpressionStatement[143,147]
          expression: CallExpression[143,146]
            callee: Identifier[143,144] name="y"
      body[7]: IfStatement[148,169]
        test: Literal[152,153] value=0 raw="0"
        consequent: ExpressionStatement[155,169]
          expression: CallExpression[155,168]
            callee: Identifier[155,156] name="x"
            arguments: Literal[166,167] value=1 raw="1"
      body[8]: ReturnStatement[170,182]
        argument: BinaryExpression[177,182] operator="+"
          left: Identifier[177,178] name="m"
          right: Identifier[181,182] name="v"
```

## prints {"mode":"beautify"}: code

```
function f(a) {
  var m = 1;
  if (!1) m = a;
  if (0) {
    var v = 1;
  }
  if (false) {
    function q() {}
    q();
  }
  const D = false;
  if (D) g();
  if (!1) x(); else y();
  if (0) x(1);
  return m + v;
}
```

## prints {"mode":"minify"}: code

```
function f(a){var m=1;if(!1)m=a;if(0){var v=1}if(false){function q(){}q()}const D=false;if(D)g();if(!1)x();else y();if(0)x(1);return m+v}
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
function f(f){y();if(0)x(/*! c */1);return NaN}
```

## prints {"mode":"copy"}: code

```
function f(a){ var m = 1; if (!1) m = a; if (0) { var v = 1 } if (false) { function q(){} q() } const D = false; if (D) g(); if (!1) x(); else y(); if (0) x(/*! c */ 1); return m + v }
```
