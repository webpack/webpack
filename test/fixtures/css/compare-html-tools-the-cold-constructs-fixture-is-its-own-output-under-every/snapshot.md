## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] right-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] function[37,48|37,47] hash[48,52|49,52]# comma[52,53] hash[53,57|54,57] right-parenthesis[57,58] right-curly-bracket[58,59] at-keyword[59,65|60,65] whitespace[65,66] ident[66,67] left-curly-bracket[67,68] delim[68,69] ident[69,70] comma[70,71] delim[71,72] ident[72,73] left-curly-bracket[73,74] ident[74,77] colon[77,78] number[78,79]integer right-curly-bracket[79,80] right-curly-bracket[80,81] delim[81,82] ident[82,83] left-curly-bracket[83,84] ident[84,99] colon[99,100] ident[100,109] semicolon[109,110] ident[110,125] colon[125,126] ident[126,135] whitespace[135,136] ident[136,142] right-curly-bracket[142,143] delim[143,144] ident[144,145] left-curly-bracket[145,146] ident[146,151] colon[151,152] dimension[152,155|152,153|153,155]integer whitespace[155,156] dimension[156,159|156,157|157,159]integer right-curly-bracket[159,160] delim[160,161] ident[161,162] left-curly-bracket[162,163] delim[163,164] delim[164,165] ident[165,166] left-curly-bracket[166,167] ident[167,170] colon[170,171] number[171,172]integer right-curly-bracket[172,173] right-curly-bracket[173,174] end=174
```

## parses: tree

```
Stylesheet[0,174]
  rules[0]: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="a"
    declarations: Declaration[3,12] name="color" name[3,8] value[9,12]
      value: Ident[9,12] value="red"
    rules: QualifiedRule[13,27] block[15,27]
      prelude[0]: Delim[13,14] value="."
      prelude[1]: Ident[14,15] value="b"
      declarations: Declaration[16,26] name="color" name[16,21] value[22,26]
        value: Ident[22,26] value="blue"
  rules[1]: QualifiedRule[28,59] block[30,59]
    prelude[0]: Delim[28,29] value="."
    prelude[1]: Ident[29,30] value="c"
    declarations: Declaration[31,58] name="color" name[31,36] value[37,58]
      value: Function[37,58] name="light-dark" name[37,47]
        value[0]: Hash[48,52] value="fff" id name[49,52]
        value[1]: Comma[52,53] value=","
        value[2]: Hash[53,57] value="000" name[54,57]
  rules[2]: AtRule[59,81] name="layer" name[60,65] block[67,81]
    prelude[0]: Whitespace[65,66] value=" "
    prelude[1]: Ident[66,67] value="x"
    rules: QualifiedRule[68,80] block[73,80]
      prelude[0]: Delim[68,69] value="."
      prelude[1]: Ident[69,70] value="d"
      prelude[2]: Comma[70,71] value=","
      prelude[3]: Delim[71,72] value="."
      prelude[4]: Ident[72,73] value="e"
      declarations: Declaration[74,79] name="top" name[74,77] value[78,79]
        value: Number[78,79] value=0 integer value[78,79]
  rules[3]: QualifiedRule[81,143] block[83,143]
    prelude[0]: Delim[81,82] value="."
    prelude[1]: Ident[82,83] value="f"
    declarations[0]: Declaration[84,109] name="text-decoration" name[84,99] value[100,109]
      value: Ident[100,109] value="underline"
    declarations[1]: Declaration[110,142] name="text-decoration" name[110,125] value[126,142]
      value[0]: Ident[126,135] value="underline"
      value[1]: Whitespace[135,136] value=" "
      value[2]: Ident[136,142] value="dotted"
  rules[4]: QualifiedRule[143,160] block[145,160]
    prelude[0]: Delim[143,144] value="."
    prelude[1]: Ident[144,145] value="g"
    declarations: Declaration[146,159] name="inset" name[146,151] value[152,159]
      value[0]: Dimension[152,155] name="px" value=1 integer name[153,155] value[152,153]
      value[1]: Whitespace[155,156] value=" "
      value[2]: Dimension[156,159] name="px" value=2 integer name[157,159] value[156,157]
  rules[5]: QualifiedRule[160,174] block[162,174]
    prelude[0]: Delim[160,161] value="."
    prelude[1]: Ident[161,162] value="h"
    rules: QualifiedRule[163,173] block[166,173]
      prelude[0]: Delim[163,164] value=">"
      prelude[1]: Delim[164,165] value="."
      prelude[2]: Ident[165,166] value="i"
      declarations: Declaration[167,172] name="top" name[167,170] value[171,172]
        value: Number[171,172] value=0 integer value[171,172]
```

## prints {"mode":"beautify"}: code

```
.a {
  color: red;
  .b {
    color: blue;
  }
}
.c {
  color: light-dark(#fff, #000);
}
@layer x {
  .d,
  .e {
    top: 0;
  }
}
.f {
  text-decoration: underline;
  text-decoration: underline dotted;
}
.g {
  inset: 1px 2px;
}
.h {
  > .i {
    top: 0;
  }
}

```

## prints {"mode":"minify"}: code

```
.a{color:red;.b{color:blue}}.c{color:light-dark(#fff,#000)}@layer x{.d,.e{top:0}}.f{text-decoration:underline;text-decoration:underline dotted}.g{inset:1px 2px}.h{>.i{top:0}}
```

## prints {"mode":"copy"}: code

```
.a{color:red;.b{color:blue}}.c{color:light-dark(#fff,#000)}@layer x{.d,.e{top:0}}.f{text-decoration:underline;text-decoration:underline dotted}.g{inset:1px 2px}.h{>.i{top:0}}
```
