## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] left-curly-bracket[3,4] whitespace[4,5] ident[5,12] colon[12,13] whitespace[13,14] number[14,16]integer semicolon[16,17] whitespace[17,18] ident[18,28] colon[28,29] whitespace[29,30] dimension[30,32|30,31|31,32]integer whitespace[32,33] ident[33,39] whitespace[39,40] delim[40,41] ident[41,50] whitespace[50,51] right-curly-bracket[51,52] whitespace[52,53] delim[53,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] whitespace[57,58] ident[58,65] colon[65,66] whitespace[66,67] number[67,70]integer whitespace[70,71] right-curly-bracket[71,72] whitespace[72,73] delim[73,74] ident[74,75] whitespace[75,76] left-curly-bracket[76,77] whitespace[77,78] ident[78,85] colon[85,86] whitespace[86,87] number[87,91]integer whitespace[91,92] right-curly-bracket[92,93] whitespace[93,94] delim[94,95] ident[95,96] whitespace[96,97] left-curly-bracket[97,98] whitespace[98,99] ident[99,106] colon[106,107] whitespace[107,108] number[108,110]integer semicolon[110,111] whitespace[111,112] ident[112,122] colon[122,123] whitespace[123,124] dimension[124,126|124,125|125,126]integer whitespace[126,127] ident[127,131] whitespace[131,132] delim[132,133] ident[133,144] whitespace[144,145] right-curly-bracket[145,146] whitespace[146,147] end=147
```

## parses: tree

```
Stylesheet[0,147]
  rules[0]: QualifiedRule[0,52] block[3,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    prelude[2]: Whitespace[2,3] value=" "
    declarations[0]: Declaration[5,16] name="z-index" name[5,12] value[14,16]
      value: Number[14,16] value=10 integer value[14,16]
    declarations[1]: Declaration[18,51] name="transition" important name[18,28] value[30,39]
      value[0]: Dimension[30,32] name="s" value=1 integer name[31,32] value[30,31]
      value[1]: Whitespace[32,33] value=" "
      value[2]: Ident[33,39] value="linear"
  rules[1]: QualifiedRule[53,72] block[56,72]
    prelude[0]: Delim[53,54] value="."
    prelude[1]: Ident[54,55] value="b"
    prelude[2]: Whitespace[55,56] value=" "
    declarations: Declaration[58,71] name="z-index" name[58,65] value[67,70]
      value: Number[67,70] value=100 integer value[67,70]
  rules[2]: QualifiedRule[73,93] block[76,93]
    prelude[0]: Delim[73,74] value="."
    prelude[1]: Ident[74,75] value="c"
    prelude[2]: Whitespace[75,76] value=" "
    declarations: Declaration[78,92] name="z-index" name[78,85] value[87,91]
      value: Number[87,91] value=1000 integer value[87,91]
  rules[3]: QualifiedRule[94,146] block[97,146]
    prelude[0]: Delim[94,95] value="."
    prelude[1]: Ident[95,96] value="d"
    prelude[2]: Whitespace[96,97] value=" "
    declarations[0]: Declaration[99,110] name="z-index" name[99,106] value[108,110]
      value: Number[108,110] value=20 integer value[108,110]
    declarations[1]: Declaration[112,145] name="transition" important name[112,122] value[124,131]
      value[0]: Dimension[124,126] name="s" value=1 integer name[125,126] value[124,125]
      value[1]: Whitespace[126,127] value=" "
      value[2]: Ident[127,131] value="ease"
```

## prints {"mode":"beautify"}: code

```
.a {
  z-index: 10;
  transition: 1s linear !important;
}
.b {
  z-index: 100;
}
.c {
  z-index: 1000;
}
.d {
  z-index: 20;
  transition: 1s ease !important;
}

```

## prints {"mode":"minify"}: code

```
.a{z-index:10;transition:1s linear!important}.b{z-index:100}.c{z-index:1000}.d{z-index:20;transition:1s!important}
```

## prints {"mode":"minify","transforms":{"rebaseZIndex":true}}: code

```
.a{z-index:10;transition:1s linear!important}.b{z-index:100}.c{z-index:1000}.d{z-index:20;transition:1s!important}
```

## prints {"mode":"copy"}: code

```
.a { z-index: 10; transition: 1s linear !important }
.b { z-index: 100 }
.c { z-index: 1000 }
.d { z-index: 20; transition: 1s ease !\69mportant }

```
