## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] right-curly-bracket[12,13] delim[13,14] ident[14,15] whitespace[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,38] colon[38,39] function[39,43|39,42] ident[43,58] comma[58,59] hash[59,63|60,63]# right-parenthesis[63,64] function[64,68|64,67] ident[68,82] comma[82,83] hash[83,87|84,87] right-parenthesis[87,88] right-curly-bracket[88,89] at-keyword[89,95|90,95] whitespace[95,96] ident[96,97] left-curly-bracket[97,98] delim[98,99] ident[99,100] comma[100,101] delim[101,102] ident[102,103] left-curly-bracket[103,104] ident[104,107] colon[107,108] number[108,109]integer right-curly-bracket[109,110] right-curly-bracket[110,111] delim[111,112] ident[112,113] left-curly-bracket[113,114] ident[114,129] colon[129,130] ident[130,139] semicolon[139,140] ident[140,161] colon[161,162] ident[162,168] right-curly-bracket[168,169] delim[169,170] ident[170,171] left-curly-bracket[171,172] ident[172,177] colon[177,178] dimension[178,181|178,179|179,181]integer whitespace[181,182] dimension[182,185|182,183|183,185]integer right-curly-bracket[185,186] delim[186,187] ident[187,188] delim[188,189] delim[189,190] ident[190,191] left-curly-bracket[191,192] ident[192,195] colon[195,196] number[196,197]integer right-curly-bracket[197,198] colon[198,199] function[199,205|199,204] colon[205,206] ident[206,210] right-parenthesis[210,211] left-curly-bracket[211,212] ident[212,227] colon[227,228] ident[228,235] semicolon[235,236] ident[236,250] colon[250,251] right-curly-bracket[251,252] end=252
```

## parses: tree

```
Stylesheet[0,252]
  rules[0]: QualifiedRule[0,13] block[2,13]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
  rules[1]: QualifiedRule[13,30] block[18,30]
    prelude[0]: Delim[13,14] value="."
    prelude[1]: Ident[14,15] value="a"
    prelude[2]: Whitespace[15,16] value=" "
    prelude[3]: Delim[16,17] value="."
    prelude[4]: Ident[17,18] value="b"
    declarations: Declaration[19,29] name="color" name[19,24] value[25,29]
      value: Ident[25,29] value="blue"
  rules[2]: QualifiedRule[30,89] block[32,89]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="c"
    declarations: Declaration[33,88] name="color" name[33,38] value[39,88]
      value[0]: Function[39,64] name="var" name[39,42]
        value[0]: Ident[43,58] value="--webpack-light"
        value[1]: Comma[58,59] value=","
        value[2]: Hash[59,63] value="fff" id name[60,63]
      value[1]: Function[64,88] name="var" name[64,67]
        value[0]: Ident[68,82] value="--webpack-dark"
        value[1]: Comma[82,83] value=","
        value[2]: Hash[83,87] value="000" name[84,87]
  rules[3]: AtRule[89,111] name="layer" name[90,95] block[97,111]
    prelude[0]: Whitespace[95,96] value=" "
    prelude[1]: Ident[96,97] value="x"
    rules: QualifiedRule[98,110] block[103,110]
      prelude[0]: Delim[98,99] value="."
      prelude[1]: Ident[99,100] value="d"
      prelude[2]: Comma[100,101] value=","
      prelude[3]: Delim[101,102] value="."
      prelude[4]: Ident[102,103] value="e"
      declarations: Declaration[104,109] name="top" name[104,107] value[108,109]
        value: Number[108,109] value=0 integer value[108,109]
  rules[4]: QualifiedRule[111,169] block[113,169]
    prelude[0]: Delim[111,112] value="."
    prelude[1]: Ident[112,113] value="f"
    declarations[0]: Declaration[114,139] name="text-decoration" name[114,129] value[130,139]
      value: Ident[130,139] value="underline"
    declarations[1]: Declaration[140,168] name="text-decoration-style" name[140,161] value[162,168]
      value: Ident[162,168] value="dotted"
  rules[5]: QualifiedRule[169,186] block[171,186]
    prelude[0]: Delim[169,170] value="."
    prelude[1]: Ident[170,171] value="g"
    declarations: Declaration[172,185] name="inset" name[172,177] value[178,185]
      value[0]: Dimension[178,181] name="px" value=1 integer name[179,181] value[178,179]
      value[1]: Whitespace[181,182] value=" "
      value[2]: Dimension[182,185] name="px" value=2 integer name[183,185] value[182,183]
  rules[6]: QualifiedRule[186,198] block[191,198]
    prelude[0]: Delim[186,187] value="."
    prelude[1]: Ident[187,188] value="h"
    prelude[2]: Delim[188,189] value=">"
    prelude[3]: Delim[189,190] value="."
    prelude[4]: Ident[190,191] value="i"
    declarations: Declaration[192,197] name="top" name[192,195] value[196,197]
      value: Number[196,197] value=0 integer value[196,197]
  rules[7]: QualifiedRule[198,252] block[211,252]
    prelude[0]: Colon[198,199] value=":"
    prelude[1]: Function[199,211] name="where" name[199,204]
      value[0]: Colon[205,206] value=":"
      value[1]: Ident[206,210] value="root"
    declarations[0]: Declaration[212,235] name="--webpack-light" name[212,227] value[228,235]
      value: Ident[228,235] value="initial"
    declarations[1]: Declaration[236,251] name="--webpack-dark" name[236,250]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
}
.a .b {
  color: blue;
}
.c {
  color: var(--webpack-light, #fff) var(--webpack-dark, #000);
}
@layer x {
  .d,
  .e {
    top: 0;
  }
}
.f {
  text-decoration: underline;
  text-decoration-style: dotted;
}
.g {
  inset: 1px 2px;
}
.h > .i {
  top: 0;
}
:where(:root) {
  --webpack-light: initial;
  --webpack-dark:;
}

```

## prints {"mode":"minify"}: code

```
.a{color:red}.a .b{color:blue}.c{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}@layer x{.d,.e{top:0}}.f{text-decoration:underline dotted}.g{inset:1px 2px}.h>.i{top:0}:where(:root){--webpack-light:initial;--webpack-dark:}
```

## prints {"mode":"copy"}: code

```
.a{color:red}.a .b{color:blue}.c{color:var(--webpack-light,#fff)var(--webpack-dark,#000)}@layer x{.d,.e{top:0}}.f{text-decoration:underline;text-decoration-style:dotted}.g{inset:1px 2px}.h>.i{top:0}:where(:root){--webpack-light:initial;--webpack-dark:}
```
