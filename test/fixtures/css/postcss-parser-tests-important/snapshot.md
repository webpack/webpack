## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer delim[18,19] ident[19,28] semicolon[28,29] whitespace[29,34] ident[34,39] colon[39,40] whitespace[40,41] ident[41,46] whitespace[46,48] delim[48,49] ident[49,58] whitespace[58,59] semicolon[59,60] whitespace[60,61] right-curly-bracket[61,62] whitespace[62,64] ident[64,65] whitespace[65,66] left-curly-bracket[66,67] whitespace[67,72] ident[72,76] colon[76,77] whitespace[77,78] ident[78,87] semicolon[87,88] whitespace[88,93] ident[93,98] colon[98,99] whitespace[99,100] ident[100,103] whitespace[103,104] ident[104,113] semicolon[113,114] whitespace[114,119] ident[119,125] colon[125,126] whitespace[126,127] dimension[127,131|127,129|129,131]integer whitespace[131,137] delim[137,138] whitespace[138,144] ident[144,153] semicolon[153,154] whitespace[154,159] ident[159,166] colon[166,167] whitespace[167,168] dimension[168,172|168,170|170,172]integer whitespace[172,177] delim[177,178] whitespace[178,180] comment[180,190|182,188|180,182]/* whitespace[190,193] ident[193,202] semicolon[202,203] whitespace[203,208] ident[208,213] colon[213,214] whitespace[214,215] dimension[215,220|215,218|218,220]integer whitespace[220,221] delim[221,222] whitespace[222,223] comment[223,234|225,232|223,225]/* whitespace[234,235] ident[235,244] semicolon[244,245] whitespace[245,250] ident[250,256] colon[256,257] whitespace[257,258] dimension[258,263|258,261|261,263]integer whitespace[263,264] comment[264,275|266,273|264,266]/* whitespace[275,276] ident[276,285] semicolon[285,286] whitespace[286,291] ident[291,298] colon[298,299] whitespace[299,300] number[300,301]integer whitespace[301,302] string[302,304|303,303] delim[304,305] whitespace[305,306] ident[306,315] semicolon[315,316] whitespace[316,321] ident[321,328] colon[328,329] whitespace[329,330] dimension[330,333|330,331|331,333]integer comment[333,342|335,340|333,335]/* delim[342,343] ident[343,352] semicolon[352,353] whitespace[353,358] ident[358,362] colon[362,363] whitespace[363,364] number[364,366]integer whitespace[366,367] delim[367,368] ident[368,377] semicolon[377,378] whitespace[378,383] ident[383,388] colon[388,389] whitespace[389,390] number[390,392]integer whitespace[392,393] delim[393,394] whitespace[394,395] ident[395,404] semicolon[404,405] whitespace[405,406] right-curly-bracket[406,407] whitespace[407,408] end=408
```

## parses: tree

```
Stylesheet[0,408]
  rules[0]: QualifiedRule[0,62] block[2,62]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    declarations[0]: Declaration[8,28] name="width" important name[8,13] value[15,18]
      value: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
    declarations[1]: Declaration[34,59] name="color" important name[34,39] value[41,46]
      value: Ident[41,46] value="black"
  rules[1]: QualifiedRule[64,407] block[66,407]
    prelude[0]: Ident[64,65] value="p"
    prelude[1]: Whitespace[65,66] value=" "
    declarations[0]: Declaration[72,87] name="prop" name[72,76] value[78,87]
      value: Ident[78,87] value="important"
    declarations[1]: Declaration[93,113] name="color" name[93,98] value[100,113]
      value[0]: Ident[100,103] value="red"
      value[1]: Whitespace[103,104] value=" "
      value[2]: Ident[104,113] value="important"
    declarations[2]: Declaration[119,153] name="margin" important name[119,125] value[127,131]
      value: Dimension[127,131] name="px" value=10 integer name[129,131] value[127,129]
    declarations[3]: Declaration[159,202] name="padding" important name[159,166] value[168,172]
      value: Dimension[168,172] name="px" value=20 integer name[170,172] value[168,170]
    declarations[4]: Declaration[208,244] name="width" important name[208,213] value[215,220]
      value: Dimension[215,220] name="px" value=100 integer name[218,220] value[215,218]
    declarations[5]: Declaration[250,285] name="height" name[250,256] value[258,285]
      value[0]: Dimension[258,263] name="px" value=100 integer name[261,263] value[258,261]
      value[1]: Whitespace[263,264] value=" "
      value[2]: Whitespace[275,276] value=" "
      value[3]: Ident[276,285] value="important"
    declarations[6]: Declaration[291,315] name="z-index" important name[291,298] value[300,304]
      value[0]: Number[300,301] value=1 integer value[300,301]
      value[1]: Whitespace[301,302] value=" "
      value[2]: String[302,304] value[303,303]
    declarations[7]: Declaration[321,352] name="padding" important name[321,328] value[330,333]
      value: Dimension[330,333] name="px" value=1 integer name[331,333] value[330,331]
    declarations[8]: Declaration[358,377] name="left" important name[358,362] value[364,366]
      value: Number[364,366] value=10 integer value[364,366]
    declarations[9]: Declaration[383,404] name="right" important name[383,388] value[390,392]
      value: Number[390,392] value=10 integer value[390,392]
```

## prints {"mode":"beautify"}: code

```
a {
  width: 1px !important;
  color: black !important;
}

p {
  prop: important;
  color: red important;
  margin: 10px !important;
  padding: 20px !  /* test */   important;
  width: 100px ! /*! test */ important;
  height: 100px /*! test */ important;
  z-index: 1 "" !important;
  padding: 1px /* sep */ !important;
  left: 10 !important;
  right: 10 !important;
}

```

## prints {"mode":"minify"}: code

```
a{color:#000!important;width:1px!important}p{prop:important;color:red important;margin:10px!important;width:100px!important;height:100px important;z-index:1""!important;padding:1px!important;left:10!important;right:10!important}/*! test *//*! test */
```

## prints {"mode":"copy"}: code

```
a {
    width: 1px!important;
    color: black  !important ;
}

p {
    prop: important;
    color: red important;
    margin: 10px      !      important;
    padding: 20px     !  /* test */   important;
    width: 100px ! /*! test */ important;
    height: 100px /*! test */ important;
    z-index: 1 ""! important;
    padding: 1px/* sep */!important;
    left: 10 !IMPORTANT;
    right: 10 ! IMPORTANT;
}

```
