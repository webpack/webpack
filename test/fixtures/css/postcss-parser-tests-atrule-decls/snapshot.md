## tokenizes: tokens

```
at-keyword[0,5|1,5] whitespace[5,6] colon[6,7] ident[7,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,18] ident[18,28] colon[28,29] whitespace[29,30] ident[30,35] whitespace[35,36] right-curly-bracket[36,37] whitespace[37,39] at-keyword[39,45|40,45] left-parenthesis[45,46] ident[46,55] colon[55,56] whitespace[56,57] number[57,58]integer right-parenthesis[58,59] whitespace[59,60] left-curly-bracket[60,61] whitespace[61,66] ident[66,76] colon[76,77] whitespace[77,78] ident[78,83] whitespace[83,84] right-curly-bracket[84,85] whitespace[85,87] at-keyword[87,97|88,97] whitespace[97,98] left-curly-bracket[98,99] whitespace[99,104] ident[104,115] colon[115,116] whitespace[116,117] string[117,127|118,126] semicolon[127,128] whitespace[128,129] right-curly-bracket[129,130] whitespace[130,132] at-keyword[132,141|133,141] whitespace[141,142] left-curly-bracket[142,143] whitespace[143,148] ident[148,153] colon[153,154] whitespace[154,155] dimension[155,160|155,158|158,160]integer semicolon[160,161] whitespace[161,162] right-curly-bracket[162,163] whitespace[163,165] at-keyword[165,178|166,178] whitespace[178,179] left-curly-bracket[179,180] whitespace[180,185] ident[185,190] colon[190,191] whitespace[191,192] dimension[192,197|192,195|195,197]integer semicolon[197,198] whitespace[198,199] right-curly-bracket[199,200] whitespace[200,201] end=201
```

## parses: tree

```
Stylesheet[0,201]
  rules[0]: AtRule[0,37] name="page" name[1,5] block[12,37]
    prelude[0]: Whitespace[5,6] value=" "
    prelude[1]: Colon[6,7] value=":"
    prelude[2]: Ident[7,11] value="left"
    prelude[3]: Whitespace[11,12] value=" "
    declarations: Declaration[18,36] name="background" name[18,28] value[30,35]
      value: Ident[30,35] value="black"
  rules[1]: AtRule[39,85] name="media" name[40,45] block[60,85]
    prelude[0]: SimpleBlock[45,59] value="("
      value[0]: Ident[46,55] value="min-width"
      value[1]: Colon[55,56] value=":"
      value[2]: Whitespace[56,57] value=" "
      value[3]: Number[57,58] value=0 integer value[57,58]
    prelude[1]: Whitespace[59,60] value=" "
    declarations: Declaration[66,84] name="background" name[66,76] value[78,83]
      value: Ident[78,83] value="white"
  rules[2]: AtRule[87,130] name="font-face" name[88,97] block[98,130]
    prelude: Whitespace[97,98] value=" "
    declarations: Declaration[104,127] name="family-name" name[104,115] value[117,127]
      value: String[117,127] value="A;' /**/" value[118,126]
  rules[3]: AtRule[132,163] name="viewport" name[133,141] block[142,163]
    prelude: Whitespace[141,142] value=" "
    declarations: Declaration[148,160] name="width" name[148,153] value[155,160]
      value: Dimension[155,160] name="px" value=110 integer name[158,160] value[155,158]
  rules[4]: AtRule[165,200] name="-ms-viewport" name[166,178] block[179,200]
    prelude: Whitespace[178,179] value=" "
    declarations: Declaration[185,197] name="width" name[185,190] value[192,197]
      value: Dimension[192,197] name="px" value=100 integer name[195,197] value[192,195]
```

## prints {"mode":"beautify"}: code

```
@page :left {
  background: black;
}

@media (min-width: 0) {
  background: white;
}

@font-face {
  family-name: "A;' /**/";
}

@viewport {
  width: 110px;
}

@-ms-viewport {
  width: 100px;
}

```

## prints {"mode":"minify"}: code

```
@page :left{background:#000}@media (width>=0){background:#fff}@font-face{family-name:"A;' /**/"}@viewport{width:110px}@-ms-viewport{width:100px}
```

## prints {"mode":"copy"}: code

```
@page :left {
    background: black
}

@media(min-width: 0) {
    background: white
}

@font-face {
    family-name: "A;' /**/";
}

@viewport {
    width: 110px;
}

@-ms-viewport {
    width: 100px;
}

```
