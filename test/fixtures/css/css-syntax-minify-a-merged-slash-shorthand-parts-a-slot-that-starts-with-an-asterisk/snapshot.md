## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,17] colon[17,18] number[18,19]integer semicolon[19,20] ident[20,32] colon[32,33] delim[33,34] right-curly-bracket[34,35] delim[35,36] ident[36,37] left-curly-bracket[37,38] ident[38,56] colon[56,57] dimension[57,60|57,58|58,60]integer semicolon[60,61] ident[61,82] colon[82,83] delim[83,84] semicolon[84,85] ident[85,104] colon[104,105] ident[105,109] right-curly-bracket[109,110] delim[110,111] ident[111,112] left-curly-bracket[112,113] ident[113,131] colon[131,132] dimension[132,135|132,133|133,135]integer semicolon[135,136] ident[136,157] colon[157,158] delim[158,159] semicolon[159,160] ident[160,179] colon[179,180] string[180,183|181,182] right-curly-bracket[183,184] delim[184,185] ident[185,186] left-curly-bracket[186,187] ident[187,192] colon[192,193] ident[193,196] right-curly-bracket[196,197] whitespace[197,198] end=198
```

## parses: tree

```
Stylesheet[0,198]
  rules[0]: QualifiedRule[0,35] block[2,35]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations[0]: Declaration[3,19] name="grid-row-start" name[3,17] value[18,19]
      value: Number[18,19] value=1 integer value[18,19]
    declarations[1]: Declaration[20,34] name="grid-row-end" name[20,32] value[33,34]
      value: Delim[33,34] value="*"
  rules[1]: QualifiedRule[35,110] block[37,110]
    prelude[0]: Delim[35,36] value="."
    prelude[1]: Ident[36,37] value="b"
    declarations[0]: Declaration[38,60] name="grid-template-rows" name[38,56] value[57,60]
      value: Dimension[57,60] name="px" value=1 integer name[58,60] value[57,58]
    declarations[1]: Declaration[61,84] name="grid-template-columns" name[61,82] value[83,84]
      value: Delim[83,84] value="*"
    declarations[2]: Declaration[85,109] name="grid-template-areas" name[85,104] value[105,109]
      value: Ident[105,109] value="none"
  rules[2]: QualifiedRule[110,184] block[112,184]
    prelude[0]: Delim[110,111] value="."
    prelude[1]: Ident[111,112] value="c"
    declarations[0]: Declaration[113,135] name="grid-template-rows" name[113,131] value[132,135]
      value: Dimension[132,135] name="px" value=1 integer name[133,135] value[132,133]
    declarations[1]: Declaration[136,159] name="grid-template-columns" name[136,157] value[158,159]
      value: Delim[158,159] value="*"
    declarations[2]: Declaration[160,183] name="grid-template-areas" name[160,179] value[180,183]
      value: String[180,183] value="a" value[181,182]
  rules[3]: QualifiedRule[184,197] block[186,197]
    prelude[0]: Delim[184,185] value="."
    prelude[1]: Ident[185,186] value="d"
    declarations: Declaration[187,196] name="color" name[187,192] value[193,196]
      value: Ident[193,196] value="red"
```

## prints {"mode":"beautify"}: code

```
.a {
  grid-row-start: 1;
  grid-row-end: *;
}
.b {
  grid-template-rows: 1px;
  grid-template-columns: *;
  grid-template-areas: none;
}
.c {
  grid-template-rows: 1px;
  grid-template-columns: *;
  grid-template-areas: "a";
}
.d {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
.a{grid-row-start:1;grid-row-end:*}.b{grid-template:1px/ *}.c{grid-template:"a"1px/ *}.d{color:red}
```

## prints {"mode":"copy"}: code

```
.a{grid-row-start:1;grid-row-end:*}.b{grid-template-rows:1px;grid-template-columns:*;grid-template-areas:none}.c{grid-template-rows:1px;grid-template-columns:*;grid-template-areas:"a"}.d{color:red}

```
