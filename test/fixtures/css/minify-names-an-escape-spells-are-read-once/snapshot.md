## tokenizes: tokens

```
comment[0,67|2,65|0,2]/* whitespace[67,68] at-keyword[68,78|69,78] whitespace[78,79] ident[79,89] whitespace[89,90] left-curly-bracket[90,91] whitespace[91,92] ident[92,94] whitespace[94,95] left-curly-bracket[95,96] whitespace[96,97] ident[97,102] colon[102,103] whitespace[103,104] ident[104,107] whitespace[107,108] right-curly-bracket[108,109] whitespace[109,110] right-curly-bracket[110,111] whitespace[111,112] at-keyword[112,122|113,122] whitespace[122,123] ident[123,128] whitespace[128,129] left-curly-bracket[129,130] whitespace[130,131] ident[131,133] whitespace[133,134] left-curly-bracket[134,135] whitespace[135,136] ident[136,141] colon[141,142] whitespace[142,143] ident[143,147] whitespace[147,148] right-curly-bracket[148,149] whitespace[149,150] right-curly-bracket[150,151] whitespace[151,152] delim[152,153] ident[153,154] whitespace[154,155] left-curly-bracket[155,156] whitespace[156,157] ident[157,171] colon[171,172] whitespace[172,173] ident[173,183] whitespace[183,184] right-curly-bracket[184,185] whitespace[185,186] delim[186,187] ident[187,188] whitespace[188,189] left-curly-bracket[189,190] whitespace[190,191] ident[191,202] colon[202,203] whitespace[203,204] ident[204,218] whitespace[218,219] right-curly-bracket[219,220] whitespace[220,221] at-keyword[221,227|222,227] whitespace[227,228] left-parenthesis[228,229] ident[229,239] whitespace[239,240] delim[240,241] delim[241,242] whitespace[242,243] dimension[243,246|243,244|244,246]integer right-parenthesis[246,247] whitespace[247,248] left-curly-bracket[248,249] whitespace[249,250] delim[250,251] ident[251,252] whitespace[252,253] left-curly-bracket[253,254] whitespace[254,255] ident[255,258] colon[258,259] whitespace[259,260] number[260,261]integer whitespace[261,262] right-curly-bracket[262,263] whitespace[263,264] right-curly-bracket[264,265] whitespace[265,266] comment[266,322|268,320|266,268]/* whitespace[322,323] delim[323,324] ident[324,325] whitespace[325,326] left-curly-bracket[326,327] whitespace[327,328] ident[328,341] colon[341,342] whitespace[342,343] ident[343,347] whitespace[347,348] right-curly-bracket[348,349] whitespace[349,350] comment[350,405|352,403|350,352]/* whitespace[405,406] left-square-bracket[406,407] ident[407,408] delim[408,409] string[409,416|410,415] right-square-bracket[416,417] comma[417,418] whitespace[418,419] left-square-bracket[419,420] ident[420,421] delim[421,422] string[422,427|423,426] right-square-bracket[427,428] comma[428,429] whitespace[429,430] left-square-bracket[430,431] ident[431,432] delim[432,433] string[433,440|434,439] right-square-bracket[440,441] comma[441,442] whitespace[442,443] left-square-bracket[443,444] ident[444,445] delim[445,446] string[446,449|447,448] right-square-bracket[449,450] whitespace[450,451] left-curly-bracket[451,452] whitespace[452,453] ident[453,458] colon[458,459] whitespace[459,460] ident[460,463] whitespace[463,464] right-curly-bracket[464,465] whitespace[465,466] comment[466,507|468,505|466,468]/* whitespace[507,508] at-keyword[508,518|509,518] whitespace[518,519] ident[519,520] whitespace[520,521] left-curly-bracket[521,522] whitespace[522,523] function[523,528|523,527] right-parenthesis[528,529] whitespace[529,530] left-curly-bracket[530,531] whitespace[531,532] ident[532,535] colon[535,536] whitespace[536,537] number[537,538]integer whitespace[538,539] right-curly-bracket[539,540] whitespace[540,541] function[541,546|541,545] ident[546,547] right-parenthesis[547,548] whitespace[548,549] left-curly-bracket[549,550] whitespace[550,551] ident[551,554] colon[554,555] whitespace[555,556] dimension[556,559|556,557|557,559]integer whitespace[559,560] right-curly-bracket[560,561] whitespace[561,562] ident[562,566] whitespace[566,567] left-curly-bracket[567,568] whitespace[568,569] ident[569,572] colon[572,573] whitespace[573,574] dimension[574,577|574,575|575,577]integer whitespace[577,578] right-curly-bracket[578,579] whitespace[579,580] right-curly-bracket[580,581] whitespace[581,582] delim[582,583] ident[583,584] whitespace[584,585] left-curly-bracket[585,586] whitespace[586,587] ident[587,601] colon[601,602] whitespace[602,603] ident[603,604] whitespace[604,605] right-curly-bracket[605,606] whitespace[606,607] end=607
```

## parses: tree

```
Stylesheet[67,607]
  rules[0]: AtRule[68,111] name="keyframes" name[69,78] block[90,111]
    prelude[0]: Whitespace[78,79] value=" "
    prelude[1]: Ident[79,89] value="\\61long"
    prelude[2]: Whitespace[89,90] value=" "
    rules: QualifiedRule[92,109] block[95,109]
      prelude[0]: Ident[92,94] value="to"
      prelude[1]: Whitespace[94,95] value=" "
      declarations: Declaration[97,108] name="color" name[97,102] value[104,107]
        value: Ident[104,107] value="red"
  rules[1]: AtRule[112,151] name="keyframes" name[113,122] block[129,151]
    prelude[0]: Whitespace[122,123] value=" "
    prelude[1]: Ident[123,128] value="along"
    prelude[2]: Whitespace[128,129] value=" "
    rules: QualifiedRule[131,149] block[134,149]
      prelude[0]: Ident[131,133] value="to"
      prelude[1]: Whitespace[133,134] value=" "
      declarations: Declaration[136,148] name="color" name[136,141] value[143,147]
        value: Ident[143,147] value="blue"
  rules[2]: QualifiedRule[152,185] block[155,185]
    prelude[0]: Delim[152,153] value="."
    prelude[1]: Ident[153,154] value="a"
    prelude[2]: Whitespace[154,155] value=" "
    declarations: Declaration[157,184] name="animation-name" name[157,171] value[173,183]
      value: Ident[173,183] value="\\61long"
  rules[3]: QualifiedRule[186,220] block[189,220]
    prelude[0]: Delim[186,187] value="."
    prelude[1]: Ident[187,188] value="b"
    prelude[2]: Whitespace[188,189] value=" "
    declarations: Declaration[191,219] name="font-family" name[191,202] value[204,218]
      value: Ident[204,218] value="\\73ystem-ui"
  rules[4]: AtRule[221,265] name="media" name[222,227] block[248,265]
    prelude[0]: Whitespace[227,228] value=" "
    prelude[1]: SimpleBlock[228,247] value="("
      value[0]: Ident[229,239] value="\\77idth"
      value[1]: Whitespace[239,240] value=" "
      value[2]: Delim[240,241] value=">"
      value[3]: Delim[241,242] value="="
      value[4]: Whitespace[242,243] value=" "
      value[5]: Dimension[243,246] name="px" value=1 integer name[244,246] value[243,244]
    prelude[2]: Whitespace[247,248] value=" "
    rules: QualifiedRule[250,263] block[253,263]
      prelude[0]: Delim[250,251] value="."
      prelude[1]: Ident[251,252] value="c"
      prelude[2]: Whitespace[252,253] value=" "
      declarations: Declaration[255,262] name="top" name[255,258] value[260,261]
        value: Number[260,261] value=0 integer value[260,261]
  rules[5]: QualifiedRule[323,349] block[326,349]
    prelude[0]: Delim[323,324] value="."
    prelude[1]: Ident[324,325] value="d"
    prelude[2]: Whitespace[325,326] value=" "
    declarations: Declaration[328,348] name="user-select" name[328,341] value[343,347]
      value: Ident[343,347] value="none"
  rules[6]: QualifiedRule[406,465] block[451,465]
    prelude[0]: SimpleBlock[406,417] value="["
      value[0]: Ident[407,408] value="a"
      value[1]: Delim[408,409] value="="
      value[2]: String[409,416] value="ab" value[410,415]
    prelude[1]: Comma[417,418] value=","
    prelude[2]: Whitespace[418,419] value=" "
    prelude[3]: SimpleBlock[419,428] value="["
      value[0]: Ident[420,421] value="a"
      value[1]: Delim[421,422] value="="
      value[2]: String[422,427] value="é" value[423,426]
    prelude[4]: Comma[428,429] value=","
    prelude[5]: Whitespace[429,430] value=" "
    prelude[6]: SimpleBlock[430,441] value="["
      value[0]: Ident[431,432] value="a"
      value[1]: Delim[432,433] value="="
      value[2]: String[433,440] value="☃" value[434,439]
    prelude[7]: Comma[441,442] value=","
    prelude[8]: Whitespace[442,443] value=" "
    prelude[9]: SimpleBlock[443,450] value="["
      value[0]: Ident[444,445] value="a"
      value[1]: Delim[445,446] value="="
      value[2]: String[446,449] value="é" value[447,448]
    prelude[10]: Whitespace[450,451] value=" "
    declarations: Declaration[453,464] name="color" name[453,458] value[460,463]
      value: Ident[460,463] value="red"
  rules[7]: AtRule[508,581] name="keyframes" name[509,518] block[521,581]
    prelude[0]: Whitespace[518,519] value=" "
    prelude[1]: Ident[519,520] value="k"
    prelude[2]: Whitespace[520,521] value=" "
    rules[0]: QualifiedRule[523,540] block[530,540]
      prelude[0]: Function[523,529] name="from" name[523,527]
      prelude[1]: Whitespace[529,530] value=" "
      declarations: Declaration[532,539] name="top" name[532,535] value[537,538]
        value: Number[537,538] value=0 integer value[537,538]
    rules[1]: QualifiedRule[541,561] block[549,561]
      prelude[0]: Function[541,548] name="from" name[541,545]
        value: Ident[546,547] value="x"
      prelude[1]: Whitespace[548,549] value=" "
      declarations: Declaration[551,560] name="top" name[551,554] value[556,559]
        value: Dimension[556,559] name="px" value=1 integer name[557,559] value[556,557]
    rules[2]: QualifiedRule[562,579] block[567,579]
      prelude[0]: Ident[562,566] value="from"
      prelude[1]: Whitespace[566,567] value=" "
      declarations: Declaration[569,578] name="top" name[569,572] value[574,577]
        value: Dimension[574,577] name="px" value=2 integer name[575,577] value[574,575]
  rules[8]: QualifiedRule[582,606] block[585,606]
    prelude[0]: Delim[582,583] value="."
    prelude[1]: Ident[583,584] value="e"
    prelude[2]: Whitespace[584,585] value=" "
    declarations: Declaration[587,605] name="animation-name" name[587,601] value[603,604]
      value: Ident[603,604] value="k"
```

## prints {"mode":"beautify"}: code

```
/* An escaped backslash is part of the name, not another escape. */
@keyframes \5c 61long {
  to {
    color: red;
  }
}
@keyframes along {
  to {
    color: blue;
  }
}
.a {
  animation-name: \5c 61long;
}
.b {
  font-family: \5c 73ystem-ui;
}
@media (\5c 77idth >= 1px) {
  .c {
    top: 0;
  }
}
/* A prefixed copy ends the name where the text does. */
.d {
  \75ser-select: none;
}
/* Only an escape standing for ASCII is spelled out. */
[a="\61 b"],
[a="\e9"],
[a="\2603"],
[a="é"] {
  color: red;
}
/* A function is no keyframe selector. */
@keyframes k {
  from() {
    top: 0;
  }
  from(x) {
    top: 1px;
  }
  from {
    top: 2px;
  }
}
.e {
  animation-name: k;
}

```

## prints {"mode":"minify"}: code

```
@keyframes \5c 61long{to{color:red}}@keyframes along{to{color:blue}}.a{animation-name:\5c 61long}.b{font-family:\5c 73ystem-ui}@media (\5c 77idth>=1px){.c{top:0}}.d{user-select:none}[a="\2603"],[a="\e9"],[a=ab],[a=é]{color:red}@keyframes k{from(){top:0}from(x){top:1px}0%{top:2px}}.e{animation-name:k}
```

## prints {"mode":"minify","environment":{"browsers":["chrome 50","safari 14"]}}: code

```
@keyframes \5c 61long{to{color:red}}@keyframes along{to{color:blue}}.a{animation-name:\5c 61long}.b{font-family:\5c 73ystem-ui}@media (min-\5c 77idth:1px){.c{top:0}}.d{-webkit-user-select:none;user-select:none}[a="\2603"],[a="\e9"],[a=ab],[a=é]{color:red}@keyframes k{from(){top:0}from(x){top:1px}0%{top:2px}}.e{animation-name:k}
```

## prints {"mode":"minify","environment":{"browsers":["safari 14"]},"transforms":{"rewriteEscapes":false}}: code

```
@keyframes \5c 61long{to{color:red}}@keyframes along{to{color:blue}}.a{animation-name:\5c 61long}.b{font-family:\5c 73ystem-ui}@media (min-\5c 77idth:1px){.c{top:0}}.d{-webkit-user-select:none;\75ser-select:none}[a="\2603"],[a="\61 b"],[a="\e9"],[a=é]{color:red}@keyframes k{from(){top:0}from(x){top:1px}0%{top:2px}}.e{animation-name:k}
```

## prints {"mode":"minify","unusedSymbols":["along"],"transforms":{"renameKeyframes":true}}: code

```
@keyframes a{to{color:red}}.a{animation-name:a}.b{font-family:\5c 73ystem-ui}@media (\5c 77idth>=1px){.c{top:0}}.d{user-select:none}[a="\2603"],[a="\e9"],[a=ab],[a=é]{color:red}@keyframes k{from(){top:0}from(x){top:1px}0%{top:2px}}.e{animation-name:k}
```

## prints {"mode":"copy"}: code

```
/* An escaped backslash is part of the name, not another escape. */
@keyframes \5c 61long { to { color: red } }
@keyframes along { to { color: blue } }
.a { animation-name: \5c 61long }
.b { font-family: \5c 73ystem-ui }
@media (\5c 77idth >= 1px) { .c { top: 0 } }
/* A prefixed copy ends the name where the text does. */
.d { \75ser-select: none }
/* Only an escape standing for ASCII is spelled out. */
[a="\61 b"], [a="\e9"], [a="\2603"], [a="é"] { color: red }
/* A function is no keyframe selector. */
@keyframes k { from() { top: 0 } from(x) { top: 1px } from { top: 2px } }
.e { animation-name: k }

```
