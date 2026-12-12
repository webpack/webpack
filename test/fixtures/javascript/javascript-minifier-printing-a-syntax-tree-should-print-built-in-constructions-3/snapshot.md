## tokenizes: tokens

```
name[0,1] =[1,2] [[2,3] new[3,6] name[7,12] ,[12,13] name[13,18] ([18,19] )[19,20] ,[20,21] name[21,26] ([26,27] num[27,28] )[28,29] ,[29,30] name[30,35] ([35,36] num[36,37] )[37,38] ,[38,39] name[39,44] ([44,45] num[45,46] )[46,47] ,[47,48] name[48,53] ([53,54] string[54,57|55,56]="a" )[57,58] ,[58,59] name[59,64] ([64,65] num[65,67]=7n )[67,68] ,[68,69] name[69,74] ([74,75] name[75,76] ,[76,77] name[77,78] )[78,79] ,[79,80] name[80,85] ([85,86] ...[86,89] name[89,90] ,[90,91] string[91,94|92,93]="b" )[94,95] ,[95,96] name[96,101] ([101,102] name[102,107] ([107,108] num[108,109] ,[109,110] string[110,113|111,112]="2" )[113,114] )[114,115] ,[115,116] new[116,119] name[120,125] ([125,126] name[126,127] ,[127,128] ...[128,131] name[131,132] ,[132,133] name[133,134] )[134,135] ,[135,136] name[136,141] ([141,142] ...[142,145] [[145,146] num[146,147] ,[147,148] num[148,149] ][149,150] )[150,151] ,[151,152] name[152,157] ([157,158] num[158,159] ,[159,160] num[160,161] )[161,162] .[162,163] name[163,169] ][169,170] end=170
```

## parses: tree

```
Program[0,170] sourceType="module"
  body: ExpressionStatement[0,170]
    expression: AssignmentExpression[0,170] operator="="
      left: Identifier[0,1] name="x"
      right: ArrayExpression[2,170]
        elements[0]: NewExpression[3,12]
          callee: Identifier[7,12] name="Array"
        elements[1]: CallExpression[13,20]
          callee: Identifier[13,18] name="Array"
        elements[2]: CallExpression[21,29]
          callee: Identifier[21,26] name="Array"
          arguments: Literal[27,28] value=0 raw="0"
        elements[3]: CallExpression[30,38]
          callee: Identifier[30,35] name="Array"
          arguments: Literal[36,37] value=1 raw="1"
        elements[4]: CallExpression[39,47]
          callee: Identifier[39,44] name="Array"
          arguments: Literal[45,46] value=5 raw="5"
        elements[5]: CallExpression[48,58]
          callee: Identifier[48,53] name="Array"
          arguments: Literal[54,57] value="a" raw="\"a\""
        elements[6]: CallExpression[59,68]
          callee: Identifier[59,64] name="Array"
          arguments: Literal[65,67] value=7n raw="7n"
        elements[7]: CallExpression[69,79]
          callee: Identifier[69,74] name="Array"
          arguments[0]: Identifier[75,76] name="a"
          arguments[1]: Identifier[77,78] name="b"
        elements[8]: CallExpression[80,95]
          callee: Identifier[80,85] name="Array"
          arguments[0]: SpreadElement[86,90]
            argument: Identifier[89,90] name="a"
          arguments[1]: Literal[91,94] value="b" raw="\"b\""
        elements[9]: CallExpression[96,115]
          callee: Identifier[96,101] name="Array"
          arguments: CallExpression[102,114]
            callee: Identifier[102,107] name="Array"
            arguments[0]: Literal[108,109] value=1 raw="1"
            arguments[1]: Literal[110,113] value="2" raw="\"2\""
        elements[10]: NewExpression[116,135]
          callee: Identifier[120,125] name="Array"
          arguments[0]: Identifier[126,127] name="a"
          arguments[1]: SpreadElement[128,132]
            argument: Identifier[131,132] name="b"
          arguments[2]: Identifier[133,134] name="c"
        elements[11]: CallExpression[136,151]
          callee: Identifier[136,141] name="Array"
          arguments: SpreadElement[142,150]
            argument: ArrayExpression[145,150]
              elements[0]: Literal[146,147] value=1 raw="1"
              elements[1]: Literal[148,149] value=2 raw="2"
        elements[12]: MemberExpression[152,169]
          object: CallExpression[152,162]
            callee: Identifier[152,157] name="Array"
            arguments[0]: Literal[158,159] value=1 raw="1"
            arguments[1]: Literal[160,161] value=2 raw="2"
          property: Identifier[163,169] name="length"
```

## prints {"mode":"beautify"}: code

```
x =
  [
    new Array,
    Array(),
    Array(0),
    Array(1),
    Array(5),
    Array("a"),
    Array(7n),
    Array(a, b),
    Array(...a, "b"),
    Array(Array(1, "2")),
    new Array(a, ...b, c),
    Array(...[1, 2]),
    Array(1, 2).length
  ];
```

## prints {"mode":"minify"}: code

```
x=[new Array,Array(),Array(0),Array(1),Array(5),Array("a"),Array(7n),Array(a,b),Array(...a,"b"),Array(Array(1,"2")),new Array(a,...b,c),Array(...[1,2]),Array(1,2).length];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
x=[[],[],[],[,],[,,,,,],["a"],[7n],[a,b],[...a,"b"],[[1,"2"]],[a,...b,c],[1,2],2];
```

## prints {"mode":"copy"}: code

```
x=[new Array,Array(),Array(0),Array(1),Array(5),Array("a"),Array(7n),Array(a,b),Array(...a,"b"),Array(Array(1,"2")),new Array(a,...b,c),Array(...[1,2]),Array(1,2).length]
```
