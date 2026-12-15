## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,6] delim[6,7] ident[7,12] colon[12,13] ident[13,16] semicolon[16,17] whitespace[17,20] delim[20,21] delim[21,22] ident[22,27] colon[27,28] ident[28,31] semicolon[31,32] whitespace[32,35] delim[35,36] ident[36,40] colon[40,41] number[41,42]integer semicolon[42,43] whitespace[43,46] ident[46,52] colon[52,53] dimension[53,58|53,56|56,58]integer semicolon[58,59] whitespace[59,62] delim[62,63] ident[63,68] whitespace[68,70] colon[70,71] whitespace[71,73] dimension[73,76|73,74|74,76]integer semicolon[76,77] whitespace[77,80] delim[80,81] ident[81,89] whitespace[89,90] colon[90,91] ident[91,94] semicolon[94,95] whitespace[95,98] delim[98,99] ident[99,106] colon[106,107] comment[107,117|109,115|107,109]/* string[117,124|118,123] semicolon[124,125] whitespace[125,128] delim[128,129] ident[129,136] colon[136,137] whitespace[137,139] comment[139,148|141,146|139,141]/* whitespace[148,149] comment[149,158|151,156|149,151]/* whitespace[158,160] string[160,167|161,166] semicolon[167,168] whitespace[168,171] delim[171,172] ident[172,178] colon[178,179] function[179,184|179,183] whitespace[184,185] ident[185,188] comma[188,189] ident[189,192] whitespace[192,193] right-parenthesis[193,194] whitespace[194,195] function[195,199|195,198] string[199,227|200,226] right-parenthesis[227,228] semicolon[228,229] whitespace[229,232] delim[232,233] ident[233,238] colon[238,239] semicolon[239,240] whitespace[240,243] delim[243,244] ident[244,251] colon[251,252] comment[252,262|254,260|252,254]/* semicolon[262,263] whitespace[263,266] delim[266,267] delim[267,268] ident[268,273] colon[273,274] ident[274,277] semicolon[277,278] whitespace[278,281] delim[281,282] whitespace[282,283] ident[283,288] colon[288,289] ident[289,292] semicolon[292,293] whitespace[293,296] number[296,299]integer colon[299,300] ident[300,303] semicolon[303,304] whitespace[304,307] delim[307,308] delim[308,309] ident[309,313] colon[313,314] ident[314,317] semicolon[317,318] whitespace[318,321] delim[321,322] ident[322,329] colon[329,330] whitespace[330,333] ident[333,336] semicolon[336,337] whitespace[337,340] delim[340,341] ident[341,345] colon[345,346] ident[346,351] whitespace[351,352] left-curly-bracket[352,353] whitespace[353,354] ident[354,359] colon[359,360] ident[360,363] semicolon[363,364] whitespace[364,365] right-curly-bracket[365,366] whitespace[366,367] right-curly-bracket[367,368] whitespace[368,369] end=369
```

## parses: tree

```
Stylesheet[0,369]
  rules: QualifiedRule[0,368] block[2,368]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations: Declaration[46,58] name="_width" name[46,52] value[53,58]
      value: Dimension[53,58] name="px" value=200 integer name[56,58] value[53,56]
    rules: QualifiedRule[340,366] block[352,366]
      prelude[0]: Delim[340,341] value="."
      prelude[1]: Ident[341,345] value="item"
      prelude[2]: Colon[345,346] value=":"
      prelude[3]: Ident[346,351] value="hover"
      prelude[4]: Whitespace[351,352] value=" "
      declarations: Declaration[354,363] name="color" name[354,359] value[360,363]
        value: Ident[360,363] value="red"
```

## parses: errors

```
warning[16,17]:missing-qualified-rule-block warning[31,32]:missing-qualified-rule-block warning[42,43]:missing-qualified-rule-block warning[76,77]:missing-qualified-rule-block warning[94,95]:missing-qualified-rule-block warning[124,125]:missing-qualified-rule-block warning[167,168]:missing-qualified-rule-block warning[228,229]:missing-qualified-rule-block warning[239,240]:missing-qualified-rule-block warning[262,263]:missing-qualified-rule-block warning[277,278]:missing-qualified-rule-block warning[292,293]:missing-qualified-rule-block warning[303,304]:missing-qualified-rule-block warning[317,318]:missing-qualified-rule-block warning[336,337]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
a {
  +color: red;
  *+color: red;
  *zoom: 1;
  _width: 200px;
  +width: 1px;
  +\63 olor: red;
  +content:/* lead */ "a:b,c";
  +content:  /* one */ /* two */ "a:b,c";
  +custom: func( one,two ) url("https://example.test/a:b,c");
  +empty:;
  +comment:/* only */;
  ++color:red;
  + color:red;
  +12:red;
  +$name:red;
  +--value:   raw;
  .item:hover {
    color: red;
  }
}

```

## prints {"mode":"minify"}: code

```
a{+color:red;*+color:red;*zoom:1;_width:200px;+width  :  1px;+\63 olor :red;+content:/* lead */"a:b,c";+content:  /* one */ /* two */  "a:b,c";+custom:func( one,two ) url("https://example.test/a:b,c");+empty:;+comment:/* only */;++color:red;+ color:red;+12:red;+$name:red;+--value:   raw;.item:hover{color:red}}
```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
a {
    +color: red;
    *+color: red;
    *zoom: 1;
    _width: 200px;
    +width: 1px;
    +\63 olor: red;
    +content:/* lead */ "a:b,c";
    +content:  /* one */ /* two */ "a:b,c";
    +custom: func( one,two ) url("https://example.test/a:b,c");
    +empty:;
    +comment:/* only */;
    ++color:red;
    + color:red;
    +12:red;
    +$name:red;
    +--value:   raw;
    .item:hover {
        color: red;
    }
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a{+color:red;*+color:red;*zoom:1;_width:200px;+width  :  1px;+\63 olor :red;+content:/* lead */"a:b,c";+content:  /* one */ /* two */  "a:b,c";+custom:func( one,two ) url("https://example.test/a:b,c");+empty:;+comment:/* only */;++color:red;+ color:red;+12:red;+$name:red;+--value:   raw;.item:hover{color:red}}
```

## prints {"mode":"copy"}: code

```
a {
  +color:red;
  *+color:red;
  *zoom:1;
  _width:200px;
  +width  :  1px;
  +\63 olor :red;
  +content:/* lead */"a:b,c";
  +content:  /* one */ /* two */  "a:b,c";
  +custom:func( one,two ) url("https://example.test/a:b,c");
  +empty:;
  +comment:/* only */;
  ++color:red;
  + color:red;
  +12:red;
  +$name:red;
  +--value:   raw;
  .item:hover { color:red; }
}

```
