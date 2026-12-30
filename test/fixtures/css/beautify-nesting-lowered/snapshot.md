## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,10] delim[10,11] ident[11,15] comma[15,16] whitespace[16,17] delim[17,18] ident[18,21] whitespace[21,22] left-curly-bracket[22,23] whitespace[23,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] semicolon[36,37] whitespace[37,38] comment[38,53|40,51|38,40]/* whitespace[53,57] comment[57,74|59,72|57,59]/* whitespace[74,77] delim[77,78] ident[78,83] comma[83,84] whitespace[84,85] delim[85,86] whitespace[86,87] delim[87,88] ident[88,92] whitespace[92,93] left-curly-bracket[93,94] whitespace[94,99] ident[99,105] colon[105,106] whitespace[106,107] number[107,108]integer whitespace[108,109] ident[109,113] semicolon[113,114] whitespace[114,119] delim[119,120] colon[120,121] ident[121,126] whitespace[126,127] left-curly-bracket[127,128] whitespace[128,129] ident[129,134] colon[134,135] whitespace[135,136] ident[136,140] whitespace[140,141] right-curly-bracket[141,142] whitespace[142,147] delim[147,148] ident[148,152] whitespace[152,153] delim[153,154] whitespace[154,155] left-curly-bracket[155,156] whitespace[156,157] comment[157,170|159,168|157,159]/* whitespace[170,171] ident[171,176] colon[176,177] whitespace[177,178] ident[178,183] whitespace[183,184] right-curly-bracket[184,185] whitespace[185,188] right-curly-bracket[188,189] whitespace[189,193] at-keyword[193,199|194,199] whitespace[199,200] left-parenthesis[200,201] ident[201,210] colon[210,211] whitespace[211,212] dimension[212,217|212,215|215,217]integer right-parenthesis[217,218] whitespace[218,219] left-curly-bracket[219,220] whitespace[220,221] comment[221,228|223,226|221,223]/* whitespace[228,233] ident[233,240] colon[240,241] whitespace[241,242] dimension[242,245|242,243|243,245]integer semicolon[245,246] whitespace[246,251] delim[251,252] ident[252,253] whitespace[253,254] left-curly-bracket[254,255] whitespace[255,256] ident[256,259] colon[259,260] whitespace[260,261] number[261,262]integer whitespace[262,263] right-curly-bracket[263,264] whitespace[264,267] right-curly-bracket[267,268] whitespace[268,271] comment[271,281|273,279|271,273]/* whitespace[281,284] ident[284,289] colon[289,290] whitespace[290,291] dimension[291,295|291,293|293,295]integer semicolon[295,296] whitespace[296,297] right-curly-bracket[297,298] whitespace[298,300] at-keyword[300,306|301,306] whitespace[306,307] ident[307,308] whitespace[308,309] left-curly-bracket[309,310] whitespace[310,311] delim[311,312] ident[312,313] whitespace[313,314] left-curly-bracket[314,315] whitespace[315,316] delim[316,317] delim[317,318] ident[318,319] whitespace[319,320] left-curly-bracket[320,321] whitespace[321,322] ident[322,325] colon[325,326] whitespace[326,327] dimension[327,330|327,328|328,330]integer whitespace[330,331] right-curly-bracket[331,332] whitespace[332,333] right-curly-bracket[333,334] whitespace[334,335] right-curly-bracket[335,336] whitespace[336,337] delim[337,338] ident[338,339] left-curly-bracket[339,340] whitespace[340,341] ident[341,342] colon[342,343] whitespace[343,344] ident[344,345] whitespace[345,346] right-curly-bracket[346,347] whitespace[347,348] end=348
```

## parses: tree

```
Stylesheet[9,348]
  rules[0]: QualifiedRule[10,298] block[22,298]
    prelude[0]: Delim[10,11] value="."
    prelude[1]: Ident[11,15] value="card"
    prelude[2]: Comma[15,16] value=","
    prelude[3]: Whitespace[16,17] value=" "
    prelude[4]: Delim[17,18] value="."
    prelude[5]: Ident[18,21] value="box"
    prelude[6]: Whitespace[21,22] value=" "
    declarations[0]: Declaration[26,36] name="color" name[26,31] value[33,36]
      value: Ident[33,36] value="red"
    declarations[1]: Declaration[284,295] name="width" name[284,289] value[291,295]
      value: Dimension[291,295] name="px" value=10 integer name[293,295] value[291,293]
    rules[0]: QualifiedRule[77,189] block[93,189]
      prelude[0]: Delim[77,78] value="."
      prelude[1]: Ident[78,83] value="title"
      prelude[2]: Comma[83,84] value=","
      prelude[3]: Whitespace[84,85] value=" "
      prelude[4]: Delim[85,86] value=">"
      prelude[5]: Whitespace[86,87] value=" "
      prelude[6]: Delim[87,88] value="."
      prelude[7]: Ident[88,92] value="foot"
      prelude[8]: Whitespace[92,93] value=" "
      declarations: Declaration[99,113] name="margin" name[99,105] value[107,113]
        value[0]: Number[107,108] value=0 integer value[107,108]
        value[1]: Whitespace[108,109] value=" "
        value[2]: Ident[109,113] value="auto"
      rules[0]: QualifiedRule[119,142] block[127,142]
        prelude[0]: Delim[119,120] value="&"
        prelude[1]: Colon[120,121] value=":"
        prelude[2]: Ident[121,126] value="hover"
        prelude[3]: Whitespace[126,127] value=" "
        declarations: Declaration[129,141] name="color" name[129,134] value[136,140]
          value: Ident[136,140] value="BLUE"
      rules[1]: QualifiedRule[147,185] block[155,185]
        prelude[0]: Delim[147,148] value="."
        prelude[1]: Ident[148,152] value="dark"
        prelude[2]: Whitespace[152,153] value=" "
        prelude[3]: Delim[153,154] value="&"
        prelude[4]: Whitespace[154,155] value=" "
        declarations: Declaration[171,184] name="color" name[171,176] value[178,183]
          value: Ident[178,183] value="white"
    rules[1]: AtRule[193,268] name="media" name[194,199] block[219,268]
      prelude[0]: Whitespace[199,200] value=" "
      prelude[1]: SimpleBlock[200,218] value="("
        value[0]: Ident[201,210] value="min-width"
        value[1]: Colon[210,211] value=":"
        value[2]: Whitespace[211,212] value=" "
        value[3]: Dimension[212,217] name="px" value=100 integer name[215,217] value[212,215]
      prelude[2]: Whitespace[218,219] value=" "
      declarations: Declaration[233,245] name="padding" name[233,240] value[242,245]
        value: Dimension[242,245] name="px" value=1 integer name[243,245] value[242,243]
      rules: QualifiedRule[251,264] block[254,264]
        prelude[0]: Delim[251,252] value="."
        prelude[1]: Ident[252,253] value="x"
        prelude[2]: Whitespace[253,254] value=" "
        declarations: Declaration[256,263] name="top" name[256,259] value[261,262]
          value: Number[261,262] value=0 integer value[261,262]
  rules[1]: AtRule[300,336] name="layer" name[301,306] block[309,336]
    prelude[0]: Whitespace[306,307] value=" "
    prelude[1]: Ident[307,308] value="a"
    prelude[2]: Whitespace[308,309] value=" "
    rules: QualifiedRule[311,334] block[314,334]
      prelude[0]: Delim[311,312] value="."
      prelude[1]: Ident[312,313] value="p"
      prelude[2]: Whitespace[313,314] value=" "
      rules: QualifiedRule[316,332] block[320,332]
        prelude[0]: Delim[316,317] value="&"
        prelude[1]: Delim[317,318] value="."
        prelude[2]: Ident[318,319] value="q"
        prelude[3]: Whitespace[319,320] value=" "
        declarations: Declaration[322,331] name="top" name[322,325] value[327,330]
          value: Dimension[327,330] name="px" value=1 integer name[328,330] value[327,328]
  rules[2]: QualifiedRule[337,347] block[339,347]
    prelude[0]: Delim[337,338] value="."
    prelude[1]: Ident[338,339] value="z"
    declarations: Declaration[341,346] name="x" name[341,342] value[344,345]
      value: Ident[344,345] value="y"
```

## prints {"mode":"beautify"}: code

```
/* top */
.card,
.box {
  color: red; /* after red */

  /* about title */
  .title,
  > .foot {
    margin: 0 auto;
    &:hover {
      color: blue;
    }
    .dark & {
      /* in dark */
      color: white;
    }
  }

  @media (min-width: 100px) {
    /* m */
    padding: 1px;
    .x {
      top: 0;
    }
  }
  /* late */
  width: 10px;
}

@layer a {
  .p {
    &.q {
      top: 1px;
    }
  }
}
.z {
  x: y;
}

```

## prints {"mode":"minify"}: code

```
.box,.card{color:red;.title,>.foot{margin:0 auto;&:hover{color:blue}.dark &{color:#fff}}@media (width>=100px){padding:1px;.x{top:0}}width:10px}@layer a{.p{&.q{top:1px}}}.z{x:y}
```

## prints {"mode":"beautify","environment":{"browsers":["chrome 100"]}}: code

```
/* top */
.card,
.box {
  color: red;
} /* after red */

/* about title */
:is(.card, .box) .title,
:is(.card, .box) > .foot {
  margin: 0 auto;
}
:is(:is(.card, .box) .title, :is(.card, .box) > .foot):hover {
  color: blue;
}
.dark :is(:is(.card, .box) .title, :is(.card, .box) > .foot) {
  /* in dark */
  color: white;
}
@media (min-width: 100px) {
  /* m */
  .card,
  .box {
    padding: 1px;
  }
  :is(.card, .box) .x {
    top: 0;
  }
}
/* late */
.card,
.box {
  width: 10px;
}

@layer a {
  .p.q {
    top: 1px;
  }
}
.z {
  x: y;
}

```

## prints {"mode":"copy"}: code

```
/* top */
.card, .box {
  color: red; /* after red */

  /* about title */
  .title, > .foot {
    margin: 0 auto;
    &:hover { color: BLUE }
    .dark & { /* in dark */ color: white }
  }

  @media (min-width: 100px) { /* m */
    padding: 1px;
    .x { top: 0 }
  }
  /* late */
  width: 10px;
}

@layer a { .p { &.q { top: 1px } } }
.z{ x: y }

```
