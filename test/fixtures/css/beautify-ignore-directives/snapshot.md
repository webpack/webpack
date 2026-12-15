## tokenizes: tokens

```
comment[0,19|2,17|0,2]/* whitespace[19,20] ident[20,21] whitespace[21,24] comma[24,25] ident[25,26] whitespace[26,27] left-curly-bracket[27,28] ident[28,33] colon[33,34] whitespace[34,38] ident[38,41] semicolon[41,42] whitespace[42,43] ident[43,50] colon[50,51] whitespace[51,52] string[52,59|53,58] semicolon[59,60] right-curly-bracket[60,61] whitespace[61,62] comment[62,81|64,79|62,64]/* whitespace[81,82] at-keyword[82,88|83,88] whitespace[88,91] left-parenthesis[91,92] ident[92,101] colon[101,102] dimension[102,105|102,103|103,105]integer right-parenthesis[105,106] whitespace[106,107] left-curly-bracket[107,108] ident[108,109] whitespace[109,110] left-curly-bracket[110,111] ident[111,118] colon[118,119] number[119,120]integer whitespace[120,123] dimension[123,126|123,124|124,126]integer semicolon[126,127] right-curly-bracket[127,128] right-curly-bracket[128,129] whitespace[129,130] ident[130,131] whitespace[131,132] left-curly-bracket[132,133] whitespace[133,136] comment[136,155|138,153|136,138]/* whitespace[155,158] ident[158,163] colon[163,164] whitespace[164,169] function[169,174|169,173] whitespace[174,175] ident[175,178] comma[178,179] ident[179,182] whitespace[182,183] right-parenthesis[183,184] semicolon[184,185] whitespace[185,188] ident[188,194] colon[194,195] function[195,200|195,199] whitespace[200,201] ident[201,204] comma[204,205] ident[205,208] whitespace[208,209] right-parenthesis[209,210] semicolon[210,211] whitespace[211,214] comment[214,233|216,231|214,216]/* whitespace[233,236] ident[236,241] colon[241,242] whitespace[242,247] ident[247,250] semicolon[250,251] whitespace[251,254] ident[254,261] colon[261,262] whitespace[262,263] string[263,284|264,283] semicolon[284,285] whitespace[285,288] ident[288,293] colon[293,294] function[294,298|294,297] ident[298,301] comma[301,302] whitespace[302,303] comment[303,322|305,320|303,305]/* whitespace[322,323] ident[323,326] right-parenthesis[326,327] semicolon[327,328] whitespace[328,331] comment[331,350|333,348|331,333]/* whitespace[350,353] comment[353,367|355,365|353,355]/* whitespace[367,370] ident[370,377] colon[377,378] number[378,379]integer whitespace[379,382] dimension[382,385|382,383|383,385]integer semicolon[385,386] whitespace[386,387] right-curly-bracket[387,388] whitespace[388,389] ident[389,390] whitespace[390,391] left-curly-bracket[391,392] whitespace[392,395] comment[395,414|397,412|395,397]/* whitespace[414,417] ident[417,420] colon[420,421] warning[425,426]:newline-in-string bad-string[421,425|422,425] whitespace[425,426] right-curly-bracket[426,427] whitespace[427,428] end=428
```

## parses: tree

```
Stylesheet[19,428]
  rules[0]: QualifiedRule[20,61] block[27,61]
    prelude[0]: Ident[20,21] value="a"
    prelude[1]: Whitespace[21,24] value="   "
    prelude[2]: Comma[24,25] value=","
    prelude[3]: Ident[25,26] value="b"
    prelude[4]: Whitespace[26,27] value=" "
    declarations[0]: Declaration[28,41] name="color" name[28,33] value[38,41]
      value: Ident[38,41] value="RED"
    declarations[1]: Declaration[43,59] name="content" name[43,50] value[52,59]
      value: String[52,59] value="a:b,c" value[53,58]
  rules[1]: AtRule[82,129] name="media" name[83,88] block[107,129]
    prelude[0]: Whitespace[88,91] value="   "
    prelude[1]: SimpleBlock[91,106] value="("
      value[0]: Ident[92,101] value="min-width"
      value[1]: Colon[101,102] value=":"
      value[2]: Dimension[102,105] name="px" value=1 integer name[103,105] value[102,103]
    prelude[2]: Whitespace[106,107] value=" "
    rules: QualifiedRule[108,128] block[110,128]
      prelude[0]: Ident[108,109] value="a"
      prelude[1]: Whitespace[109,110] value=" "
      declarations: Declaration[111,126] name="padding" name[111,118] value[119,126]
        value[0]: Number[119,120] value=0 integer value[119,120]
        value[1]: Whitespace[120,123] value="   "
        value[2]: Dimension[123,126] name="px" value=1 integer name[124,126] value[123,124]
  rules[2]: QualifiedRule[130,388] block[132,388]
    prelude[0]: Ident[130,131] value="a"
    prelude[1]: Whitespace[131,132] value=" "
    declarations[0]: Declaration[158,184] name="thing" name[158,163] value[169,184]
      value: Function[169,184] name="func" name[169,173]
        value[0]: Whitespace[174,175] value=" "
        value[1]: Ident[175,178] value="one"
        value[2]: Comma[178,179] value=","
        value[3]: Ident[179,182] value="two"
        value[4]: Whitespace[182,183] value=" "
    declarations[1]: Declaration[188,210] name="normal" name[188,194] value[195,210]
      value: Function[195,210] name="func" name[195,199]
        value[0]: Whitespace[200,201] value=" "
        value[1]: Ident[201,204] value="one"
        value[2]: Comma[204,205] value=","
        value[3]: Ident[205,208] value="two"
        value[4]: Whitespace[208,209] value=" "
    declarations[2]: Declaration[236,250] name="color" name[236,241] value[247,250]
      value: Ident[247,250] value="RED"
    declarations[3]: Declaration[254,284] name="content" name[254,261] value[263,284]
      value: String[263,284] value="/* format-ignore */" value[264,283]
    declarations[4]: Declaration[288,327] name="color" name[288,293] value[294,327]
      value: Function[294,327] name="var" name[294,297]
        value[0]: Ident[298,301] value="--x"
        value[1]: Comma[301,302] value=","
        value[2]: Whitespace[302,303] value=" "
        value[3]: Whitespace[322,323] value=" "
        value[4]: Ident[323,326] value="red"
    declarations[5]: Declaration[370,385] name="padding" name[370,377] value[378,385]
      value[0]: Number[378,379] value=0 integer value[378,379]
      value[1]: Whitespace[379,382] value="   "
      value[2]: Dimension[382,385] name="px" value=1 integer name[383,385] value[382,383]
  rules[3]: QualifiedRule[389,427] block[391,427]
    prelude[0]: Ident[389,390] value="a"
    prelude[1]: Whitespace[390,391] value=" "
    declarations: Declaration[417,426] name="bad" name[417,420] value[421,425]
      value: BadString[421,425] value="\"bad" value[422,425]
```

## prints {"mode":"beautify"}: code

```
/* format-ignore */
a   ,b {color:    RED; content: "a:b,c";}
/* format-ignore */
@media   (min-width:1px) {a {padding:0   1px;}}
a {
  /* format-ignore */
  thing:     func( one,two );
  normal: func(one, two);
  /* format-ignore */
  color:
    RED;
  content: "/* format-ignore */";
  color: var(--x, /* format-ignore */ red);
  /* format-ignore */
  /* ordinary */
  padding: 0 1px;
}
a {
  /* format-ignore */
  bad:"bad

}

```

## prints {"mode":"minify"}: code

```
a,b{color:red;content:"a:b,c"}@media (width>=1px){a{padding:0 1px}}a{thing:func(one,two);normal:func(one,two);color:red;content:"/* format-ignore */";color:var(--x,red);padding:0 1px;bad:"bad
}
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
/* format-ignore */
a   ,b {color:    RED; content: "a:b,c";}
/* format-ignore */
@media   (min-width:1px) {a {padding:0   1px;}}
a {
  /* format-ignore */
  thing:     func( one,two );
  normal: func(one, two);
  /* format-ignore */
  color:
    RED;
  content: "/* format-ignore */";
  color: var(
    --x,
    /* format-ignore */ red
  );
  /* format-ignore */
  /* ordinary */
  padding: 0 1px;
}
a {
  /* format-ignore */
  bad:"bad

}

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
/* format-ignore */
a   ,b {color:    RED; content: "a:b,c";}
/* format-ignore */
@media   (min-width:1px) {a {padding:0   1px;}}
a {
    /* format-ignore */
    thing:     func( one,two );
    normal: func(one, two);
    /* format-ignore */
    color:
    RED;
    content: "/* format-ignore */";
    color: var(
        --x,
        /* format-ignore */ red
    );
    /* format-ignore */
    /* ordinary */
    padding: 0 1px;
}
a {
    /* format-ignore */
    bad:"bad

}

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
a,
b {
  color: red;
  content: "a:b,c";
}
@media (min-width: 1px) {
  a {
    padding: 0 1px;
  }
}
a {
  thing: func(one, two);
  normal: func(one, two);
  color: red;
  content: "/* format-ignore */";
  color: var(--x, red);
  padding: 0 1px;
}
a {
  bad: "bad
;
}

```

## prints {"mode":"minify","source":"input.css"}: code

```
a,b{color:red;content:"a:b,c"}@media (width>=1px){a{padding:0 1px}}a{thing:func(one,two);normal:func(one,two);color:red;content:"/* format-ignore */";color:var(--x,red);padding:0 1px;bad:"bad
}
```

## prints {"mode":"copy"}: code

```
/* format-ignore */
a   ,b {color:    RED; content: "a:b,c";}
/* format-ignore */
@media   (min-width:1px) {a {padding:0   1px;}}
a {
  /* format-ignore */
  thing:     func( one,two );
  normal:func( one,two );
  /* format-ignore */
  color:
    RED;
  content: "/* format-ignore */";
  color:var(--x, /* format-ignore */ red);
  /* format-ignore */
  /* ordinary */
  padding:0   1px;
}
a {
  /* format-ignore */
  bad:"bad
}

```

## parses: errors

```
warning[425,426]:newline-in-string
```
