## tokenizes: tokens

```
delim[0,1] ident[1,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,22] comment[22,50|24,48|22,24]/* whitespace[50,55] ident[55,68] colon[68,69] whitespace[69,70] ident[70,71] number[71,74]integer semicolon[74,75] whitespace[75,90] comment[90,112|92,110|90,92]/* whitespace[112,117] ident[117,130] colon[130,131] whitespace[131,132] ident[132,133] number[133,135]integer dimension[135,138|135,137|137,138]integer semicolon[138,139] whitespace[139,144] ident[144,157] colon[157,158] whitespace[158,159] ident[159,160] number[160,165]integer dimension[165,170|165,168|168,170]integer semicolon[170,171] whitespace[171,179] comment[179,200|181,198|179,181]/* whitespace[200,205] ident[205,218] colon[218,219] whitespace[219,220] ident[220,221] number[221,223]integer delim[223,224] delim[224,225] semicolon[225,226] whitespace[226,240] comment[240,260|242,258|240,242]/* whitespace[260,265] ident[265,278] colon[278,279] whitespace[279,280] ident[280,281] number[281,286]integer dimension[286,291|286,289|289,291]integer comma[291,292] whitespace[292,293] ident[293,294] number[294,296]integer delim[296,297] delim[297,298] semicolon[298,299] whitespace[299,300] comment[300,321|302,319|300,302]/* whitespace[321,322] right-curly-bracket[322,323] whitespace[323,325] comment[325,336|327,334|325,327]/* whitespace[336,337] at-keyword[337,347|338,347] whitespace[347,348] left-curly-bracket[348,349] whitespace[349,352] ident[352,365] colon[365,366] whitespace[366,367] ident[367,368] dimension[368,373|368,370|370,373]integer comma[373,374] whitespace[374,375] ident[375,376] delim[376,377] ident[377,381] semicolon[381,382] whitespace[382,385] ident[385,398] colon[398,399] whitespace[399,400] ident[400,401] dimension[401,406|401,403|403,406]integer comma[406,407] whitespace[407,408] ident[408,409] delim[409,410] ident[410,414] semicolon[414,415] whitespace[415,416] right-curly-bracket[416,417] whitespace[417,418] end=418
```

## parses: tree

```
Stylesheet[0,418]
  rules[0]: QualifiedRule[0,323] block[16,323]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,15] value="unicode-ranges"
    prelude[2]: Whitespace[15,16] value="\n"
    declarations[0]: Declaration[55,74] name="unicode-range" name[55,68] value[70,74]
      value[0]: Ident[70,71] value="U"
      value[1]: Number[71,74] value=26 integer value[71,74]
    declarations[1]: Declaration[117,138] name="unicode-range" name[117,130] value[132,138]
      value[0]: Ident[132,133] value="U"
      value[1]: Number[133,135] value=0 integer value[133,135]
      value[2]: Dimension[135,138] name="F" value=-7 integer name[137,138] value[135,137]
    declarations[2]: Declaration[144,170] name="unicode-range" name[144,157] value[159,170]
      value[0]: Ident[159,160] value="U"
      value[1]: Number[160,165] value=25 integer value[160,165]
      value[2]: Dimension[165,170] name="FF" value=0 integer name[168,170] value[165,168]
    declarations[3]: Declaration[205,225] name="unicode-range" name[205,218] value[220,225]
      value[0]: Ident[220,221] value="U"
      value[1]: Number[221,223] value=4 integer value[221,223]
      value[2]: Delim[223,224] value="?"
      value[3]: Delim[224,225] value="?"
    declarations[4]: Declaration[265,298] name="unicode-range" name[265,278] value[280,298]
      value[0]: Ident[280,281] value="U"
      value[1]: Number[281,286] value=25 integer value[281,286]
      value[2]: Dimension[286,291] name="FF" value=0 integer name[289,291] value[286,289]
      value[3]: Comma[291,292] value=","
      value[4]: Whitespace[292,293] value=" "
      value[5]: Ident[293,294] value="U"
      value[6]: Number[294,296] value=4 integer value[294,296]
      value[7]: Delim[296,297] value="?"
      value[8]: Delim[297,298] value="?"
  rules[1]: AtRule[337,417] name="font-face" name[338,347] block[348,417]
    prelude: Whitespace[347,348] value=" "
    declarations[0]: Declaration[352,381] name="unicode-range" name[352,365] value[367,381]
      value[0]: Ident[367,368] value="U"
      value[1]: Dimension[368,373] name="F00" value=0 integer name[370,373] value[368,370]
      value[2]: Comma[373,374] value=","
      value[3]: Whitespace[374,375] value=" "
      value[4]: Ident[375,376] value="U"
      value[5]: Delim[376,377] value="+"
      value[6]: Ident[377,381] value="F000"
    declarations[1]: Declaration[385,414] name="unicode-range" name[385,398] value[400,414]
      value[0]: Ident[400,401] value="U"
      value[1]: Dimension[401,406] name="f00" value=0 integer name[403,406] value[401,403]
      value[2]: Comma[406,407] value=","
      value[3]: Whitespace[407,408] value=" "
      value[4]: Ident[408,409] value="U"
      value[5]: Delim[409,410] value="+"
      value[6]: Ident[410,414] value="f000"
```

## prints {"mode":"beautify"}: code

```
.unicode-ranges {
  /* <unicode-range> values */
  unicode-range: U+26; /* single codepoint */
  unicode-range: U+0-7F;
  unicode-range: U+0025-00FF; /* codepoint range */
  unicode-range: U+4??; /* wildcard range */
  unicode-range: U+0025-00FF, U+4??; /* multiple values */
}

/* #3646 */
@font-face {
  unicode-range: U+0F00, U+F000;
  unicode-range: U+0f00, U+f000;
}

```

## prints {"mode":"minify"}: code

```
.unicode-ranges{unicode-range:U+26;unicode-range:U+0-7F;unicode-range:U+25-FF;unicode-range:U+4??;unicode-range:U+25-FF,U+4??}@font-face{unicode-range:U+F00,U+F000;unicode-range:U+f00,U+f000}
```

## prints {"mode":"copy"}: code

```
.unicode-ranges
{
    /* <unicode-range> values */
    unicode-range: U+26;               /* single codepoint */
    unicode-range: U+0-7F;
    unicode-range: U+0025-00FF;        /* codepoint range */
    unicode-range: U+4??;              /* wildcard range */
    unicode-range: U+0025-00FF, U+4??; /* multiple values */
}

/* #3646 */
@font-face {
  unicode-range: U+0F00, U+F000;
  unicode-range: U+0f00, U+f000;
}

```
