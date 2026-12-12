## tokenizes: tokens

```
name[0,3] ([3,4] string[4,9|5,8]="abc" [[9,10] string[10,18|11,17]="length" ][18,19] )[19,20] ;[20,21] name[21,24] ([24,25] [[25,26] num[26,27] ,[27,28] num[28,29] ,[29,30] num[30,31] ][31,32] [[32,33] string[33,41|34,40]="length" ][41,42] )[42,43] ;[43,44] name[44,47] ([47,48] [[48,49] ,[49,50] ,[50,51] num[51,52] ][52,53] [[53,54] string[54,62|55,61]="length" ][62,63] )[63,64] ;[64,65] name[65,68] ([68,69] regexp[69,72|70,71]=/a/ [[72,73] string[73,81|74,80]="source" ][81,82] )[82,83] ;[83,84] name[84,87] ([87,88] string[88,91|89,90]="a" [[91,92] string[92,95|93,94]="x" ][95,96] )[96,97] ;[97,98] name[98,101] ([101,102] string[102,105|103,104]="a" [[105,106] num[106,107] ][107,108] )[108,109] ;[109,110] name[110,113] ([113,114] name[114,115] ?.[115,117] [[117,118] string[118,126|119,125]="length" ][126,127] )[127,128] ;[128,129] delete[129,135] string[135,139|136,138]="ab" [[139,140] string[140,148|141,147]="length" ][148,149] end=149
```

## parses: tree

```
Program[0,149] sourceType="module"
  body[0]: ExpressionStatement[0,21]
    expression: CallExpression[0,20]
      callee: Identifier[0,3] name="use"
      arguments: MemberExpression[4,19] computed
        object: Literal[4,9] value="abc" raw="\"abc\""
        property: Literal[10,18] value="length" raw="\"length\""
  body[1]: ExpressionStatement[21,44]
    expression: CallExpression[21,43]
      callee: Identifier[21,24] name="use"
      arguments: MemberExpression[25,42] computed
        object: ArrayExpression[25,32]
          elements[0]: Literal[26,27] value=1 raw="1"
          elements[1]: Literal[28,29] value=2 raw="2"
          elements[2]: Literal[30,31] value=3 raw="3"
        property: Literal[33,41] value="length" raw="\"length\""
  body[2]: ExpressionStatement[44,65]
    expression: CallExpression[44,64]
      callee: Identifier[44,47] name="use"
      arguments: MemberExpression[48,63] computed
        object: ArrayExpression[48,53]
          elements[0]: null
          elements[1]: null
          elements[2]: Literal[51,52] value=1 raw="1"
        property: Literal[54,62] value="length" raw="\"length\""
  body[3]: ExpressionStatement[65,84]
    expression: CallExpression[65,83]
      callee: Identifier[65,68] name="use"
      arguments: MemberExpression[69,82] computed
        object: Literal[69,72] raw="/a/"
        property: Literal[73,81] value="source" raw="\"source\""
  body[4]: ExpressionStatement[84,98]
    expression: CallExpression[84,97]
      callee: Identifier[84,87] name="use"
      arguments: MemberExpression[88,96] computed
        object: Literal[88,91] value="a" raw="\"a\""
        property: Literal[92,95] value="x" raw="\"x\""
  body[5]: ExpressionStatement[98,110]
    expression: CallExpression[98,109]
      callee: Identifier[98,101] name="use"
      arguments: MemberExpression[102,108] computed
        object: Literal[102,105] value="a" raw="\"a\""
        property: Literal[106,107] value=0 raw="0"
  body[6]: ExpressionStatement[110,129]
    expression: CallExpression[110,128]
      callee: Identifier[110,113] name="use"
      arguments: ChainExpression[114,127]
        expression: MemberExpression[114,127] computed optional
          object: Identifier[114,115] name="a"
          property: Literal[118,126] value="length" raw="\"length\""
  body[7]: ExpressionStatement[129,149]
    expression: UnaryExpression[129,149] prefix operator="delete"
      argument: MemberExpression[135,149] computed
        object: Literal[135,139] value="ab" raw="\"ab\""
        property: Literal[140,148] value="length" raw="\"length\""
```

## prints {"mode":"beautify"}: code

```
use("abc"["length"]);
use([1, 2, 3]["length"]);
use([, , 1]["length"]);
use(/a/["source"]);
use("a"["x"]);
use("a"[0]);
use(a?.["length"]);
delete "ab"["length"];
```

## prints {"mode":"minify"}: code

```
use("abc"["length"]);use([1,2,3]["length"]);use([,,1]["length"]);use(/a/["source"]);use("a"["x"]);use("a"[0]);use(a?.["length"]);delete"ab"["length"];
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":{"toplevel":false}}: code

```
use(3),use(3),use(3),use("a"),use("a".x),use("a"),use(a?.length),delete"ab".length;
```

## prints {"mode":"copy"}: code

```
use("abc"["length"]);use([1,2,3]["length"]);use([,,1]["length"]);use(/a/["source"]);use("a"["x"]);use("a"[0]);use(a?.["length"]);delete"ab"["length"]
```
