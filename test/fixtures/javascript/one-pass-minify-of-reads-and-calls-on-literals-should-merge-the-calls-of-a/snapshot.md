## tokenizes: tokens

```
name[0,3] name[4,5] =[5,6] name[6,7] ([7,8] )[8,9] ,[9,10] name[10,11] =[11,12] name[12,13] ([13,14] )[14,15] ;[15,16] name[16,17] ?[17,18] name[18,19] ([19,20] ...[20,23] name[23,24] )[24,25] :[25,26] name[26,27] ([27,28] ...[28,31] name[31,32] )[32,33] ;[33,34] name[34,35] ?[35,36] name[36,37] ([37,38] ...[38,41] name[41,42] )[42,43] :[43,44] name[44,45] ([45,46] ...[46,49] name[49,50] )[50,51] ;[51,52] name[52,53] ?[53,54] name[54,55] ([55,56] num[56,57] ,[57,58] ...[58,61] name[61,62] ,[62,63] num[63,64] )[64,65] :[65,66] name[66,67] ([67,68] num[68,69] ,[69,70] ...[70,73] name[73,74] ,[74,75] num[75,76] )[76,77] ;[77,78] name[78,79] ?[79,80] new[80,83] name[84,85] ([85,86] ...[86,89] name[89,90] )[90,91] :[91,92] new[92,95] name[96,97] ([97,98] ...[98,101] name[101,102] )[102,103] ;[103,104] name[104,105] ?[105,106] name[106,107] ([107,108] ...[108,111] name[111,112] )[112,113] :[113,114] name[114,115] ([115,116] name[116,117] )[117,118] ;[118,119] name[119,120] ?[120,121] name[121,122] ([122,123] ...[123,126] [[126,127] num[127,128] ,[128,129] num[129,130] ][130,131] )[131,132] :[132,133] name[133,134] ([134,135] ...[135,138] name[138,139] )[139,140] ;[140,141] end=141
```

## parses: tree

```
Program[0,141] sourceType="module"
  body[0]: VariableDeclaration[0,16] kind="let"
    declarations[0]: VariableDeclarator[4,9]
      id: Identifier[4,5] name="x"
      init: CallExpression[6,9]
        callee: Identifier[6,7] name="g"
    declarations[1]: VariableDeclarator[10,15]
      id: Identifier[10,11] name="b"
      init: CallExpression[12,15]
        callee: Identifier[12,13] name="h"
  body[1]: ExpressionStatement[16,34]
    expression: ConditionalExpression[16,33]
      test: Identifier[16,17] name="x"
      consequent: CallExpression[18,25]
        callee: Identifier[18,19] name="b"
        arguments: SpreadElement[20,24]
          argument: Identifier[23,24] name="c"
      alternate: CallExpression[26,33]
        callee: Identifier[26,27] name="b"
        arguments: SpreadElement[28,32]
          argument: Identifier[31,32] name="d"
  body[2]: ExpressionStatement[34,52]
    expression: ConditionalExpression[34,51]
      test: Identifier[34,35] name="x"
      consequent: CallExpression[36,43]
        callee: Identifier[36,37] name="b"
        arguments: SpreadElement[38,42]
          argument: Identifier[41,42] name="x"
      alternate: CallExpression[44,51]
        callee: Identifier[44,45] name="b"
        arguments: SpreadElement[46,50]
          argument: Identifier[49,50] name="c"
  body[3]: ExpressionStatement[52,78]
    expression: ConditionalExpression[52,77]
      test: Identifier[52,53] name="x"
      consequent: CallExpression[54,65]
        callee: Identifier[54,55] name="b"
        arguments[0]: Literal[56,57] value=1 raw="1"
        arguments[1]: SpreadElement[58,62]
          argument: Identifier[61,62] name="c"
        arguments[2]: Literal[63,64] value=2 raw="2"
      alternate: CallExpression[66,77]
        callee: Identifier[66,67] name="b"
        arguments[0]: Literal[68,69] value=1 raw="1"
        arguments[1]: SpreadElement[70,74]
          argument: Identifier[73,74] name="d"
        arguments[2]: Literal[75,76] value=2 raw="2"
  body[4]: ExpressionStatement[78,104]
    expression: ConditionalExpression[78,103]
      test: Identifier[78,79] name="x"
      consequent: NewExpression[80,91]
        callee: Identifier[84,85] name="b"
        arguments: SpreadElement[86,90]
          argument: Identifier[89,90] name="c"
      alternate: NewExpression[92,103]
        callee: Identifier[96,97] name="b"
        arguments: SpreadElement[98,102]
          argument: Identifier[101,102] name="d"
  body[5]: ExpressionStatement[104,119]
    expression: ConditionalExpression[104,118]
      test: Identifier[104,105] name="x"
      consequent: CallExpression[106,113]
        callee: Identifier[106,107] name="b"
        arguments: SpreadElement[108,112]
          argument: Identifier[111,112] name="c"
      alternate: CallExpression[114,118]
        callee: Identifier[114,115] name="b"
        arguments: Identifier[116,117] name="d"
  body[6]: ExpressionStatement[119,141]
    expression: ConditionalExpression[119,140]
      test: Identifier[119,120] name="x"
      consequent: CallExpression[121,132]
        callee: Identifier[121,122] name="b"
        arguments: SpreadElement[123,131]
          argument: ArrayExpression[126,131]
            elements[0]: Literal[127,128] value=1 raw="1"
            elements[1]: Literal[129,130] value=2 raw="2"
      alternate: CallExpression[133,140]
        callee: Identifier[133,134] name="b"
        arguments: SpreadElement[135,139]
          argument: Identifier[138,139] name="d"
```

## prints {"mode":"beautify"}: code

```
let x = g(), b = h();
x ? b(...c) : b(...d);
x ? b(...x) : b(...c);
x ? b(1, ...c, 2) : b(1, ...d, 2);
x ? new b(...c) : new b(...d);
x ? b(...c) : b(d);
x ? b(...[1, 2]) : b(...d);
```

## prints {"mode":"minify"}: code

```
let x=g(),b=h();x?b(...c):b(...d);x?b(...x):b(...c);x?b(1,...c,2):b(1,...d,2);x?new b(...c):new b(...d);x?b(...c):b(d);x?b(...[1,2]):b(...d);
```

## prints {"mode":"copy"}: code

```
let x=g(),b=h();x?b(...c):b(...d);x?b(...x):b(...c);x?b(1,...c,2):b(1,...d,2);x?new b(...c):new b(...d);x?b(...c):b(d);x?b(...[1,2]):b(...d);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
let x=g(),b=h();b(...x?c:d),b(...x||c),b(1,...x?c:d,2),new b(...x?c:d),x?b(...c):b(d),x?b(1,2):b(...d);
```
