## tokenizes: tokens

```
[[0,1] string[4,9|5,8]="abc" ,[9,10] string[13,18|14,17]="abc" ,[18,19] string[23,27|24,26]="'" ,[27,28] string[32,35|33,34]="\"" ,[35,36] string[39,43|40,42]="\"" ,[43,44] string[47,52|48,51]="\\\"" ,[52,53] string[57,60|58,59]="'" ,[60,61] string[64,68|65,67]="'" ,[68,69] string[72,77|73,76]="\\'" ,[77,78] string[82,87|83,86]="'\"" ,[87,88] string[91,96|92,95]="'\"" ,[96,97] string[101,105|102,104]="\\" ,[105,106] string[109,113|110,112]="\\" ,[113,114] string[118,122|119,121]="\u0000" ,[122,123] string[126,130|127,129]="🐶" ,[130,131] string[135,149|136,148]="𐐨" ,[149,150] ][151,152] ;[152,153] end=154
```

## parses: tree

```
Program[0,154] sourceType="module"
  body: ExpressionStatement[0,153]
    expression: ArrayExpression[0,152]
      elements[0]: Literal[4,9] value="abc" raw="\"abc\""
      elements[1]: Literal[13,18] value="abc" raw="'abc'"
      elements[2]: Literal[23,27] value="'" raw="'\\''"
      elements[3]: Literal[32,35] value="\"" raw="'\"'"
      elements[4]: Literal[39,43] value="\"" raw="'\\\"'"
      elements[5]: Literal[47,52] value="\\\"" raw="'\\\\\"'"
      elements[6]: Literal[57,60] value="'" raw="\"'\""
      elements[7]: Literal[64,68] value="'" raw="\"\\'\""
      elements[8]: Literal[72,77] value="\\'" raw="\"\\\\'\""
      elements[9]: Literal[82,87] value="'\"" raw="\"'\\\"\""
      elements[10]: Literal[91,96] value="'\"" raw="'\\'\"'"
      elements[11]: Literal[101,105] value="\\" raw="'\\\\'"
      elements[12]: Literal[109,113] value="\\" raw="\"\\\\\""
      elements[13]: Literal[118,122] value="\u0000" raw="'\\0'"
      elements[14]: Literal[126,130] value="🐶" raw="'🐶'"
      elements[15]: Literal[135,149] value="𐐨" raw="'\\uD801\\uDC28'"
```

## prints {"mode":"beautify"}: code

```
[
  "abc",
  "abc",
  "'",
  '"',
  '"',
  '\\"',
  "'",
  "'",
  "\\'",
  "'\"",
  "'\"",
  "\\",
  "\\",
  "\0",
  "🐶",
  "𐐨"
];
```

## prints {"mode":"minify"}: code

```
["abc","abc","'",'"','"','\\"',"'","'","\\'","'\"","'\"","\\","\\","\0","🐶","𐐨"];
```

## prints {"mode":"copy"}: code

```
[
  "abc",
  'abc',

  '\'',

  '"',
  '\"',
  '\\"',

  "'",
  "\'",
  "\\'",

  "'\"",
  '\'"',

  '\\',
  "\\",

  '\0',
  '🐶',

  '\uD801\uDC28',
];

```
