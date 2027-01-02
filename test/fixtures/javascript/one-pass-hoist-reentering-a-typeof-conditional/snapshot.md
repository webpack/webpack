## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] name[10,11] :[11,12] num[13,14] ,[14,15] name[16,17] :[17,18] num[19,20] ,[20,21] name[22,23] :[23,24] num[25,26] }[27,28] ;[28,29] name[30,37] .[37,38] name[38,41] ([41,42] typeof[42,48] ([49,50] num[50,51] ,[51,52] name[53,54] .[54,55] name[55,56] )[56,57] ?[58,59] ([60,61] num[61,62] ?[63,64] name[65,66] .[66,67] name[67,68] :[69,70] name[71,72] .[72,73] name[73,74] )[74,75] :[76,77] num[78,79] )[79,80] ;[80,81] name[82,89] .[89,90] name[90,93] ([93,94] [[94,95] num[95,96] ,[96,97] typeof[98,104] ([105,106] num[106,107] ,[107,108] name[109,110] .[110,111] name[111,112] )[112,113] ?[114,115] ([116,117] num[117,118] ?[119,120] name[121,122] .[122,123] name[123,124] :[125,126] name[127,128] .[128,129] name[129,130] )[130,131] :[132,133] num[134,135] ][135,136] [[136,137] num[137,138] ][138,139] )[139,140] ;[140,141] end=142
```

## parses: tree

```
Program[0,142] sourceType="module"
  body[0]: VariableDeclaration[0,29] kind="var"
    declarations: VariableDeclarator[4,28]
      id: Identifier[4,5] name="o"
      init: ObjectExpression[8,28]
        properties[0]: Property[10,14] kind="init"
          key: Identifier[10,11] name="a"
          value: Literal[13,14] value=1 raw="1"
        properties[1]: Property[16,20] kind="init"
          key: Identifier[16,17] name="b"
          value: Literal[19,20] value=2 raw="2"
        properties[2]: Property[22,26] kind="init"
          key: Identifier[22,23] name="c"
          value: Literal[25,26] value=3 raw="3"
  body[1]: ExpressionStatement[30,81]
    expression: CallExpression[30,80]
      callee: MemberExpression[30,41]
        object: Identifier[30,37] name="console"
        property: Identifier[38,41] name="log"
      arguments: ConditionalExpression[42,79]
        test: UnaryExpression[42,57] prefix operator="typeof"
          argument: SequenceExpression[50,56]
            expressions[0]: Literal[50,51] value=0 raw="0"
            expressions[1]: MemberExpression[53,56]
              object: Identifier[53,54] name="o"
              property: Identifier[55,56] name="a"
        consequent: ConditionalExpression[61,74]
          test: Literal[61,62] value=0 raw="0"
          consequent: MemberExpression[65,68]
            object: Identifier[65,66] name="o"
            property: Identifier[67,68] name="c"
          alternate: MemberExpression[71,74]
            object: Identifier[71,72] name="o"
            property: Identifier[73,74] name="b"
        alternate: Literal[78,79] value=0 raw="0"
  body[2]: ExpressionStatement[82,141]
    expression: CallExpression[82,140]
      callee: MemberExpression[82,93]
        object: Identifier[82,89] name="console"
        property: Identifier[90,93] name="log"
      arguments: MemberExpression[94,139] computed
        object: ArrayExpression[94,136]
          elements[0]: Literal[95,96] value=0 raw="0"
          elements[1]: ConditionalExpression[98,135]
            test: UnaryExpression[98,113] prefix operator="typeof"
              argument: SequenceExpression[106,112]
                expressions[0]: Literal[106,107] value=0 raw="0"
                expressions[1]: MemberExpression[109,112]
                  object: Identifier[109,110] name="o"
                  property: Identifier[111,112] name="a"
            consequent: ConditionalExpression[117,130]
              test: Literal[117,118] value=0 raw="0"
              consequent: MemberExpression[121,124]
                object: Identifier[121,122] name="o"
                property: Identifier[123,124] name="c"
              alternate: MemberExpression[127,130]
                object: Identifier[127,128] name="o"
                property: Identifier[129,130] name="b"
            alternate: Literal[134,135] value=0 raw="0"
        property: Literal[137,138] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
var o = { a: 1, b: 2, c: 3 };
console.log(typeof (0, o.a) ? 0 ? o.c : o.b : 0);
console.log([0, typeof (0, o.a) ? 0 ? o.c : o.b : 0][1]);
```

## prints {"mode":"minify"}: code

```
var o={a:1,b:2,c:3};console.log(typeof(0,o.a)?0?o.c:o.b:0);console.log([0,typeof(0,o.a)?0?o.c:o.b:0][1]);
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
var o={a:1,b:2,c:3};console.log((o.a,o.b)),console.log((o.a,o.b));
```

## prints {"mode":"copy"}: code

```
var o = { a: 1, b: 2, c: 3 };
console.log(typeof (0, o.a) ? (0 ? o.c : o.b) : 0);
console.log([0, typeof (0, o.a) ? (0 ? o.c : o.b) : 0][1]);

```
