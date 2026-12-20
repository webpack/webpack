## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] string[12,18|13,17]="1234" [[18,19] num[19,20] ][20,21] +/-[21,22] num[22,23] ,[23,24] string[24,28|25,27]="ab" [[28,29] num[29,30] ][30,31] ,[31,32] string[32,36|33,35]="ab" [[36,37] num[37,38] ][38,39] ,[39,40] string[40,44|41,43]="ab" [[44,45] +/-[45,46] num[46,47] ][47,48] ,[48,49] string[49,53|50,52]="ab" [[53,54] num[54,57] ][57,58] ,[58,59] string[59,63|60,62]="ab" [[63,64] num[64,65] +/-[65,66] num[66,67] ][67,68] ,[68,69] string[69,73|70,72]="ab" [[73,74] ([74,75] name[75,82] .[82,83] name[83,86] ([86,87] num[87,88] )[88,89] ,[89,90] num[90,91] )[91,92] ][92,93] ,[93,94] delete[94,100] string[100,104|101,103]="ab" [[104,105] num[105,106] ][106,107] )[107,108] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: ExpressionStatement[0,108]
    expression: CallExpression[0,108]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: BinaryExpression[12,23] operator="+"
        left: MemberExpression[12,21] computed
          object: Literal[12,18] value="1234" raw="\"1234\""
          property: Literal[19,20] value=0 raw="0"
        right: Literal[22,23] value=1 raw="1"
      arguments[1]: MemberExpression[24,31] computed
        object: Literal[24,28] value="ab" raw="\"ab\""
        property: Literal[29,30] value=1 raw="1"
      arguments[2]: MemberExpression[32,39] computed
        object: Literal[32,36] value="ab" raw="\"ab\""
        property: Literal[37,38] value=2 raw="2"
      arguments[3]: MemberExpression[40,48] computed
        object: Literal[40,44] value="ab" raw="\"ab\""
        property: UnaryExpression[45,47] prefix operator="-"
          argument: Literal[46,47] value=1 raw="1"
      arguments[4]: MemberExpression[49,58] computed
        object: Literal[49,53] value="ab" raw="\"ab\""
        property: Literal[54,57] value=1.5 raw="1.5"
      arguments[5]: MemberExpression[59,68] computed
        object: Literal[59,63] value="ab" raw="\"ab\""
        property: BinaryExpression[64,67] operator="-"
          left: Literal[64,65] value=1 raw="1"
          right: Literal[66,67] value=1 raw="1"
      arguments[6]: MemberExpression[69,93] computed
        object: Literal[69,73] value="ab" raw="\"ab\""
        property: SequenceExpression[75,91]
          expressions[0]: CallExpression[75,89]
            callee: MemberExpression[75,86]
              object: Identifier[75,82] name="console"
              property: Identifier[83,86] name="log"
            arguments: Literal[87,88] value=0 raw="0"
          expressions[1]: Literal[90,91] value=1 raw="1"
      arguments[7]: UnaryExpression[94,107] prefix operator="delete"
        argument: MemberExpression[100,107] computed
          object: Literal[100,104] value="ab" raw="\"ab\""
          property: Literal[105,106] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log(
  "1234"[0] + 1,
  "ab"[1],
  "ab"[2],
  "ab"[-1],
  "ab"[1.5],
  "ab"[1 - 1],
  "ab"[console.log(0), 1],
  delete "ab"[0]
);
```

## prints {"mode":"minify"}: code

```
console.log("1234"[0]+1,"ab"[1],"ab"[2],"ab"[-1],"ab"[1.5],"ab"[1-1],"ab"[console.log(0),1],delete"ab"[0]);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
console.log("11","b",void 0,void 0,void 0,"a","ab"[console.log(0),1],delete"ab"[0]);
```

## prints {"mode":"copy"}: code

```
console.log("1234"[0]+1,"ab"[1],"ab"[2],"ab"[-1],"ab"[1.5],"ab"[1-1],"ab"[(console.log(0),1)],delete"ab"[0])
```
