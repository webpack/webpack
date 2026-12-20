## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,11] comma[11,12] ident[12,19] comma[19,20] ident[20,25] comma[25,26] ident[26,29] right-parenthesis[29,30] whitespace[30,31] colon[31,32] function[32,35|32,34] ident[35,42] comma[42,43] ident[43,50] comma[50,51] ident[51,56] comma[56,57] ident[57,60] right-parenthesis[60,61] whitespace[61,62] colon[62,63] function[63,66|63,65] ident[66,73] comma[73,74] ident[74,81] comma[81,82] ident[82,87] comma[87,88] ident[88,91] right-parenthesis[91,92] whitespace[92,93] ident[93,95] whitespace[95,96] left-curly-bracket[96,97] whitespace[97,98] ident[98,103] colon[103,104] ident[104,107] semicolon[107,108] whitespace[108,109] right-curly-bracket[109,110] whitespace[110,111] colon[111,112] function[112,118|112,117] hash[118,121|119,121]# colon[121,122] ident[122,129] whitespace[129,130] delim[130,131] whitespace[131,132] hash[132,137|133,137]# colon[137,138] ident[138,145] whitespace[145,146] delim[146,147] whitespace[147,148] hash[148,151|149,151]# colon[151,152] ident[152,159] comma[159,160] hash[160,163|161,163]# colon[163,164] ident[164,171] whitespace[171,172] delim[172,173] whitespace[173,174] hash[174,179|175,179]# colon[179,180] ident[180,187] whitespace[187,188] delim[188,189] whitespace[189,190] hash[190,193|191,193]# colon[193,194] ident[194,201] comma[201,202] hash[202,205|203,205]# colon[205,206] ident[206,213] whitespace[213,214] delim[214,215] whitespace[215,216] hash[216,221|217,221]# colon[221,222] ident[222,229] whitespace[229,230] delim[230,231] whitespace[231,232] hash[232,235|233,235]# colon[235,236] ident[236,243] right-parenthesis[243,244] whitespace[244,245] delim[245,246] whitespace[246,247] hash[247,254|248,254]# whitespace[254,255] delim[255,256] whitespace[256,257] hash[257,259|258,259]# whitespace[259,260] left-curly-bracket[260,261] right-curly-bracket[261,262] whitespace[262,263] delim[263,264] ident[264,270] whitespace[270,271] left-curly-bracket[271,272] whitespace[272,273] delim[273,274] whitespace[274,275] delim[275,276] ident[276,300] colon[300,301] function[301,305|301,304] delim[305,306] ident[306,330] right-parenthesis[330,331] colon[331,332] function[332,336|332,335] delim[336,337] ident[337,362] right-parenthesis[362,363] whitespace[363,364] delim[364,365] whitespace[365,366] delim[366,367] ident[367,392] whitespace[392,393] left-curly-bracket[393,394] right-curly-bracket[394,395] whitespace[395,396] right-curly-bracket[396,397] whitespace[397,398] delim[398,399] ident[399,423] delim[423,424] delim[424,425] ident[425,450] delim[450,451] delim[451,452] ident[452,476] whitespace[476,477] left-curly-bracket[477,478] right-curly-bracket[478,479] whitespace[479,480] delim[480,481] ident[481,486] whitespace[486,487] delim[487,488] whitespace[488,489] delim[489,490] ident[490,495] whitespace[495,496] delim[496,497] whitespace[497,498] delim[498,499] ident[499,503] whitespace[503,504] left-curly-bracket[504,505] right-curly-bracket[505,506] whitespace[506,508] delim[508,509] ident[509,514] comma[514,515] whitespace[515,516] comment[516,531|518,529|516,518]/* whitespace[531,532] delim[532,533] ident[533,534] colon[534,535] ident[535,540] whitespace[540,541] left-curly-bracket[541,542] right-curly-bracket[542,543] whitespace[543,544] at-keyword[544,560|545,560] whitespace[560,561] colon[561,562] ident[562,569] whitespace[569,570] delim[570,571] ident[571,576] comma[576,577] whitespace[577,578] comment[578,604|580,602|578,580]/* whitespace[604,605] delim[605,606] ident[606,607] colon[607,608] ident[608,613] semicolon[613,614] whitespace[614,615] end=615
```

## parses: tree

```
Stylesheet[0,615]
  rules[0]: QualifiedRule[0,110] block[96,110]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Function[1,30] name="is" name[1,3]
      value[0]: Ident[4,11] value="section"
      value[1]: Comma[11,12] value=","
      value[2]: Ident[12,19] value="article"
      value[3]: Comma[19,20] value=","
      value[4]: Ident[20,25] value="aside"
      value[5]: Comma[25,26] value=","
      value[6]: Ident[26,29] value="nav"
    prelude[2]: Whitespace[30,31] value=" "
    prelude[3]: Colon[31,32] value=":"
    prelude[4]: Function[32,61] name="is" name[32,34]
      value[0]: Ident[35,42] value="section"
      value[1]: Comma[42,43] value=","
      value[2]: Ident[43,50] value="article"
      value[3]: Comma[50,51] value=","
      value[4]: Ident[51,56] value="aside"
      value[5]: Comma[56,57] value=","
      value[6]: Ident[57,60] value="nav"
    prelude[5]: Whitespace[61,62] value=" "
    prelude[6]: Colon[62,63] value=":"
    prelude[7]: Function[63,92] name="is" name[63,65]
      value[0]: Ident[66,73] value="section"
      value[1]: Comma[73,74] value=","
      value[2]: Ident[74,81] value="article"
      value[3]: Comma[81,82] value=","
      value[4]: Ident[82,87] value="aside"
      value[5]: Comma[87,88] value=","
      value[6]: Ident[88,91] value="nav"
    prelude[8]: Whitespace[92,93] value=" "
    prelude[9]: Ident[93,95] value="h1"
    prelude[10]: Whitespace[95,96] value=" "
    declarations: Declaration[98,107] name="color" name[98,103] value[104,107]
      value: Ident[104,107] value="red"
  rules[1]: QualifiedRule[111,262] block[260,262]
    prelude[0]: Colon[111,112] value=":"
    prelude[1]: Function[112,244] name="where" name[112,117]
      value[0]: Hash[118,121] value="p0" id name[119,121]
      value[1]: Colon[121,122] value=":"
      value[2]: Ident[122,129] value="checked"
      value[3]: Whitespace[129,130] value=" "
      value[4]: Delim[130,131] value="~"
      value[5]: Whitespace[131,132] value=" "
      value[6]: Hash[132,137] value="play" id name[133,137]
      value[7]: Colon[137,138] value=":"
      value[8]: Ident[138,145] value="checked"
      value[9]: Whitespace[145,146] value=" "
      value[10]: Delim[146,147] value="~"
      value[11]: Whitespace[147,148] value=" "
      value[12]: Hash[148,151] value="c1" id name[149,151]
      value[13]: Colon[151,152] value=":"
      value[14]: Ident[152,159] value="checked"
      value[15]: Comma[159,160] value=","
      value[16]: Hash[160,163] value="p1" id name[161,163]
      value[17]: Colon[163,164] value=":"
      value[18]: Ident[164,171] value="checked"
      value[19]: Whitespace[171,172] value=" "
      value[20]: Delim[172,173] value="~"
      value[21]: Whitespace[173,174] value=" "
      value[22]: Hash[174,179] value="play" id name[175,179]
      value[23]: Colon[179,180] value=":"
      value[24]: Ident[180,187] value="checked"
      value[25]: Whitespace[187,188] value=" "
      value[26]: Delim[188,189] value="~"
      value[27]: Whitespace[189,190] value=" "
      value[28]: Hash[190,193] value="c2" id name[191,193]
      value[29]: Colon[193,194] value=":"
      value[30]: Ident[194,201] value="checked"
      value[31]: Comma[201,202] value=","
      value[32]: Hash[202,205] value="p2" id name[203,205]
      value[33]: Colon[205,206] value=":"
      value[34]: Ident[206,213] value="checked"
      value[35]: Whitespace[213,214] value=" "
      value[36]: Delim[214,215] value="~"
      value[37]: Whitespace[215,216] value=" "
      value[38]: Hash[216,221] value="play" id name[217,221]
      value[39]: Colon[221,222] value=":"
      value[40]: Ident[222,229] value="checked"
      value[41]: Whitespace[229,230] value=" "
      value[42]: Delim[230,231] value="~"
      value[43]: Whitespace[231,232] value=" "
      value[44]: Hash[232,235] value="cO" id name[233,235]
      value[45]: Colon[235,236] value=":"
      value[46]: Ident[236,243] value="checked"
    prelude[2]: Whitespace[244,245] value=" "
    prelude[3]: Delim[245,246] value="~"
    prelude[4]: Whitespace[246,247] value=" "
    prelude[5]: Hash[247,254] value="result" id name[248,254]
    prelude[6]: Whitespace[254,255] value=" "
    prelude[7]: Delim[255,256] value=">"
    prelude[8]: Whitespace[256,257] value=" "
    prelude[9]: Hash[257,259] value="c" id name[258,259]
    prelude[10]: Whitespace[259,260] value=" "
  rules[2]: QualifiedRule[263,397] block[271,397]
    prelude[0]: Delim[263,264] value="."
    prelude[1]: Ident[264,270] value="parent"
    prelude[2]: Whitespace[270,271] value=" "
    rules: QualifiedRule[273,395] block[393,395]
      prelude[0]: Delim[273,274] value="~"
      prelude[1]: Whitespace[274,275] value=" "
      prelude[2]: Delim[275,276] value="."
      prelude[3]: Ident[276,300] value="first-long-selector-name"
      prelude[4]: Colon[300,301] value=":"
      prelude[5]: Function[301,331] name="not" name[301,304]
        value[0]: Delim[305,306] value="."
        value[1]: Ident[306,330] value="first-long-argument-name"
      prelude[6]: Colon[331,332] value=":"
      prelude[7]: Function[332,363] name="not" name[332,335]
        value[0]: Delim[336,337] value="."
        value[1]: Ident[337,362] value="second-long-argument-name"
      prelude[8]: Whitespace[363,364] value=" "
      prelude[9]: Delim[364,365] value="~"
      prelude[10]: Whitespace[365,366] value=" "
      prelude[11]: Delim[366,367] value="."
      prelude[12]: Ident[367,392] value="second-long-selector-name"
      prelude[13]: Whitespace[392,393] value=" "
  rules[3]: QualifiedRule[398,479] block[477,479]
    prelude[0]: Delim[398,399] value="."
    prelude[1]: Ident[399,423] value="first-long-selector-name"
    prelude[2]: Delim[423,424] value=">"
    prelude[3]: Delim[424,425] value="."
    prelude[4]: Ident[425,450] value="second-long-selector-name"
    prelude[5]: Delim[450,451] value="+"
    prelude[6]: Delim[451,452] value="."
    prelude[7]: Ident[452,476] value="third-long-selector-name"
    prelude[8]: Whitespace[476,477] value=" "
  rules[4]: QualifiedRule[480,506] block[504,506]
    prelude[0]: Delim[480,481] value="."
    prelude[1]: Ident[481,486] value="short"
    prelude[2]: Whitespace[486,487] value=" "
    prelude[3]: Delim[487,488] value=">"
    prelude[4]: Whitespace[488,489] value=" "
    prelude[5]: Delim[489,490] value="."
    prelude[6]: Ident[490,495] value="child"
    prelude[7]: Whitespace[495,496] value=" "
    prelude[8]: Delim[496,497] value="+"
    prelude[9]: Whitespace[497,498] value=" "
    prelude[10]: Delim[498,499] value="."
    prelude[11]: Ident[499,503] value="next"
    prelude[12]: Whitespace[503,504] value=" "
  rules[5]: QualifiedRule[508,543] block[541,543]
    prelude[0]: Delim[508,509] value="."
    prelude[1]: Ident[509,514] value="first"
    prelude[2]: Comma[514,515] value=","
    prelude[3]: Whitespace[515,516] value="\n"
    prelude[4]: Whitespace[531,532] value="\n"
    prelude[5]: Delim[532,533] value="."
    prelude[6]: Ident[533,534] value="a"
    prelude[7]: Colon[534,535] value=":"
    prelude[8]: Ident[535,540] value="HOVER"
    prelude[9]: Whitespace[540,541] value=" "
  rules[6]: AtRule[544,613] name="custom-selector" name[545,560]
    prelude[0]: Whitespace[560,561] value=" "
    prelude[1]: Colon[561,562] value=":"
    prelude[2]: Ident[562,569] value="--mixed"
    prelude[3]: Whitespace[569,570] value=" "
    prelude[4]: Delim[570,571] value="."
    prelude[5]: Ident[571,576] value="first"
    prelude[6]: Comma[576,577] value=","
    prelude[7]: Whitespace[577,578] value="\n"
    prelude[8]: Whitespace[604,605] value="\n"
    prelude[9]: Delim[605,606] value="."
    prelude[10]: Ident[606,607] value="a"
    prelude[11]: Colon[607,608] value=":"
    prelude[12]: Ident[608,613] value="hover"
```

## prints {"mode":"beautify"}: code

```
:is(section, article, aside, nav)
  :is(section, article, aside, nav)
  :is(section, article, aside, nav)
  h1 {
  color: red;
}
:where(
    #p0:checked ~ #play:checked ~ #c1:checked,
    #p1:checked ~ #play:checked ~ #c2:checked,
    #p2:checked ~ #play:checked ~ #cO:checked
  )
  ~ #result
  > #c {
}
.parent {
  ~ .first-long-selector-name:not(.first-long-argument-name):not(
      .second-long-argument-name
    )
    ~ .second-long-selector-name {
  }
}
.first-long-selector-name
  > .second-long-selector-name
  + .third-long-selector-name {
}
.short > .child + .next {
}

.first,
/* KEEP CASE */
.a:hover {
}
@custom-selector :--mixed
  .first,
  /* KEEP CUSTOM SELECTOR */
  .a:hover;

```

## prints {"mode":"minify"}: code

```
:is(section,article,aside,nav) :is(section,article,aside,nav) :is(section,article,aside,nav) h1{color:red}@custom-selector :--mixed .first,.a:hover;
```

## prints {"mode":"beautify","printWidth":40,"source":"input.css"}: code

```
:is(section, article, aside, nav)
  :is(section, article, aside, nav)
  :is(section, article, aside, nav)
  h1 {
  color: red;
}
:where(
    #p0:checked
      ~ #play:checked
      ~ #c1:checked,
    #p1:checked
      ~ #play:checked
      ~ #c2:checked,
    #p2:checked
      ~ #play:checked
      ~ #cO:checked
  )
  ~ #result
  > #c {
}
.parent {
  ~ .first-long-selector-name:not(
      .first-long-argument-name
    ):not(.second-long-argument-name)
    ~ .second-long-selector-name {
  }
}
.first-long-selector-name
  > .second-long-selector-name
  + .third-long-selector-name {
}
.short > .child + .next {
}

.first,
/* KEEP CASE */
.a:hover {
}
@custom-selector :--mixed
  .first,
  /* KEEP CUSTOM SELECTOR */
  .a:hover;

```

## prints {"mode":"beautify","printWidth":120,"source":"input.css"}: code

```
:is(section, article, aside, nav) :is(section, article, aside, nav) :is(section, article, aside, nav) h1 {
  color: red;
}
:where(
    #p0:checked ~ #play:checked ~ #c1:checked,
    #p1:checked ~ #play:checked ~ #c2:checked,
    #p2:checked ~ #play:checked ~ #cO:checked
  )
  ~ #result
  > #c {
}
.parent {
  ~ .first-long-selector-name:not(.first-long-argument-name):not(.second-long-argument-name)
    ~ .second-long-selector-name {
  }
}
.first-long-selector-name > .second-long-selector-name + .third-long-selector-name {
}
.short > .child + .next {
}

.first,
/* KEEP CASE */
.a:hover {
}
@custom-selector :--mixed
  .first,
  /* KEEP CUSTOM SELECTOR */
  .a:hover;

```

## prints {"mode":"beautify","printWidth":40,"tabWidth":4,"source":"input.css"}: code

```
:is(section, article, aside, nav)
    :is(section, article, aside, nav)
    :is(section, article, aside, nav)
    h1 {
    color: red;
}
:where(
        #p0:checked
            ~ #play:checked
            ~ #c1:checked,
        #p1:checked
            ~ #play:checked
            ~ #c2:checked,
        #p2:checked
            ~ #play:checked
            ~ #cO:checked
    )
    ~ #result
    > #c {
}
.parent {
    ~ .first-long-selector-name:not(
            .first-long-argument-name
        ):not(
            .second-long-argument-name
        )
        ~ .second-long-selector-name {
    }
}
.first-long-selector-name
    > .second-long-selector-name
    + .third-long-selector-name {
}
.short > .child + .next {
}

.first,
/* KEEP CASE */
.a:hover {
}
@custom-selector :--mixed
    .first,
    /* KEEP CUSTOM SELECTOR */
    .a:hover;

```

## prints {"mode":"minify","source":"input.css"}: code

```
:is(section,article,aside,nav) :is(section,article,aside,nav) :is(section,article,aside,nav) h1{color:red}@custom-selector :--mixed .first,.a:hover;
```

## prints {"mode":"copy"}: code

```
:is(section,article,aside,nav) :is(section,article,aside,nav) :is(section,article,aside,nav) h1 { color:red; }
:where(#p0:checked ~ #play:checked ~ #c1:checked,#p1:checked ~ #play:checked ~ #c2:checked,#p2:checked ~ #play:checked ~ #cO:checked) ~ #result > #c {}
.parent { ~ .first-long-selector-name:not(.first-long-argument-name):not(.second-long-argument-name) ~ .second-long-selector-name {} }
.first-long-selector-name>.second-long-selector-name+.third-long-selector-name {}
.short > .child + .next {}

.first,
/* KEEP CASE */
.a:HOVER {}
@custom-selector :--mixed .first,
/* KEEP CUSTOM SELECTOR */
.a:hover;

```

## prints {"mode":"beautify","transforms":{"comments":false},"source":"input.css"}: code

```
:is(section, article, aside, nav)
  :is(section, article, aside, nav)
  :is(section, article, aside, nav)
  h1 {
  color: red;
}
:where(
    #p0:checked ~ #play:checked ~ #c1:checked,
    #p1:checked ~ #play:checked ~ #c2:checked,
    #p2:checked ~ #play:checked ~ #cO:checked
  )
  ~ #result
  > #c {
}
.parent {
  ~ .first-long-selector-name:not(.first-long-argument-name):not(
      .second-long-argument-name
    )
    ~ .second-long-selector-name {
  }
}
.first-long-selector-name
  > .second-long-selector-name
  + .third-long-selector-name {
}
.short > .child + .next {
}

.first,
.a:hover {
}
@custom-selector :--mixed .first, .a:hover;

```

## prints {"mode":"beautify","transforms":{"foldCase":false},"source":"input.css"}: code

```
:is(section, article, aside, nav)
  :is(section, article, aside, nav)
  :is(section, article, aside, nav)
  h1 {
  color: red;
}
:where(
    #p0:checked ~ #play:checked ~ #c1:checked,
    #p1:checked ~ #play:checked ~ #c2:checked,
    #p2:checked ~ #play:checked ~ #cO:checked
  )
  ~ #result
  > #c {
}
.parent {
  ~ .first-long-selector-name:not(.first-long-argument-name):not(
      .second-long-argument-name
    )
    ~ .second-long-selector-name {
  }
}
.first-long-selector-name
  > .second-long-selector-name
  + .third-long-selector-name {
}
.short > .child + .next {
}

.first,
/* KEEP CASE */
.a:HOVER {
}
@custom-selector :--mixed
  .first,
  /* KEEP CUSTOM SELECTOR */
  .a:hover;

```
