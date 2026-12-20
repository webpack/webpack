## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] function[9,20|9,19] ident[20,23] comma[23,24] ident[24,28] right-parenthesis[28,29] right-curly-bracket[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,45] colon[45,46] ident[46,50] semicolon[50,51] ident[51,58] colon[58,59] string[59,66|60,65] semicolon[66,67] ident[67,73] colon[73,74] number[74,75]integer right-curly-bracket[75,76] delim[76,77] ident[77,78] left-curly-bracket[78,79] ident[79,91] colon[91,92] ident[92,96] semicolon[96,97] ident[97,106] colon[106,107] ident[107,111] semicolon[111,112] ident[112,118] colon[118,119] number[119,120]integer right-curly-bracket[120,121] delim[121,122] ident[122,123] left-curly-bracket[123,124] ident[124,136] colon[136,137] ident[137,141] semicolon[141,142] ident[142,152] colon[152,153] number[153,154]integer semicolon[154,155] ident[155,161] colon[161,162] number[162,163]integer right-curly-bracket[163,164] delim[164,165] ident[165,166] left-curly-bracket[166,167] ident[167,179] colon[179,180] ident[180,184] semicolon[184,185] dimension[185,188|185,186|186,188]integer semicolon[188,189] ident[189,195] colon[195,196] number[196,197]integer right-curly-bracket[197,198] end=198
```

## parses: tree

```
Stylesheet[0,198]
  rules[0]: QualifiedRule[0,30] block[2,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="x"
    declarations: Declaration[3,29] name="color" name[3,8] value[9,29]
      value: Function[9,29] name="light-dark" name[9,19]
        value[0]: Ident[20,23] value="red"
        value[1]: Comma[23,24] value=","
        value[2]: Ident[24,28] value="blue"
  rules[1]: QualifiedRule[30,76] block[32,76]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="a"
    declarations[0]: Declaration[33,50] name="color-scheme" name[33,45] value[46,50]
      value: Ident[46,50] value="dark"
    declarations[1]: Declaration[51,66] name="content" name[51,58] value[59,66]
      value: String[59,66] value="a;\"b" value[60,65]
    declarations[2]: Declaration[67,75] name="margin" name[67,73] value[74,75]
      value: Number[74,75] value=0 integer value[74,75]
  rules[2]: QualifiedRule[76,121] block[78,121]
    prelude[0]: Delim[76,77] value="."
    prelude[1]: Ident[77,78] value="b"
    declarations[0]: Declaration[79,96] name="color-scheme" name[79,91] value[92,96]
      value: Ident[92,96] value="dark"
    declarations[1]: Declaration[97,111] name="grid-area" name[97,106] value[107,111]
      value: Ident[107,111] value="a;b"
    declarations[2]: Declaration[112,120] name="margin" name[112,118] value[119,120]
      value: Number[119,120] value=0 integer value[119,120]
  rules[3]: QualifiedRule[121,164] block[123,164]
    prelude[0]: Delim[121,122] value="."
    prelude[1]: Ident[122,123] value="c"
    declarations[0]: Declaration[124,141] name="color-scheme" name[124,136] value[137,141]
      value: Ident[137,141] value="dark"
    declarations[1]: Declaration[142,154] name="-x-unknown" name[142,152] value[153,154]
      value: Number[153,154] value=1 integer value[153,154]
    declarations[2]: Declaration[155,163] name="margin" name[155,161] value[162,163]
      value: Number[162,163] value=0 integer value[162,163]
  rules[4]: QualifiedRule[164,198] block[166,198]
    prelude[0]: Delim[164,165] value="."
    prelude[1]: Ident[165,166] value="e"
    declarations[0]: Declaration[167,184] name="color-scheme" name[167,179] value[180,184]
      value: Ident[180,184] value="dark"
    declarations[1]: Declaration[189,197] name="margin" name[189,195] value[196,197]
      value: Number[196,197] value=0 integer value[196,197]
```

## parses: errors

```
warning[188,189]:missing-qualified-rule-block
```

## prints {"mode":"beautify"}: code

```
.x {
  color: light-dark(red, blue);
}
.a {
  color-scheme: dark;
  content: 'a;"b';
  margin: 0;
}
.b {
  color-scheme: dark;
  grid-area: a\;b;
  margin: 0;
}
.c {
  color-scheme: dark;
  -x-unknown: 1;
  margin: 0;
}
.e {
  color-scheme: dark;
  1px;
  margin: 0;
}

```

## prints {"mode":"minify"}: code

```
.x{color:light-dark(red,blue)}.a{color-scheme:dark;content:'a;"b';margin:0}.b{color-scheme:dark;grid-area:a\;b;margin:0}.c{color-scheme:dark;-x-unknown:1;margin:0}.e{color-scheme:dark;1px;margin:0}
```

## prints {"mode":"copy"}: code

```
.x{color:light-dark(red,blue)}.a{color-scheme:dark;content:"a;\"b";margin:0}.b{color-scheme:dark;grid-area:a\;b;margin:0}.c{color-scheme:dark;-x-unknown:1;margin:0}.e{color-scheme:dark;1px;margin:0}
```
