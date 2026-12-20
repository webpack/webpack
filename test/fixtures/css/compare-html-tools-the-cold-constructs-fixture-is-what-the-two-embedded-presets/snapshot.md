## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,8] colon[8,9] ident[9,12] semicolon[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,21] colon[21,22] ident[22,26] right-curly-bracket[26,27] right-curly-bracket[27,28] delim[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,36] colon[36,37] function[37,48|37,47] hash[48,52|49,52]# comma[52,53] hash[53,57|54,57] right-parenthesis[57,58] right-curly-bracket[58,59] at-keyword[59,65|60,65] whitespace[65,66] ident[66,67] left-curly-bracket[67,68] delim[68,69] ident[69,70] left-curly-bracket[70,71] ident[71,74] colon[74,75] number[75,76]integer right-curly-bracket[76,77] right-curly-bracket[77,78] at-keyword[78,84|79,84] whitespace[84,85] ident[85,86] left-curly-bracket[86,87] delim[87,88] ident[88,89] left-curly-bracket[89,90] ident[90,93] colon[93,94] number[94,95]integer right-curly-bracket[95,96] right-curly-bracket[96,97] delim[97,98] ident[98,99] left-curly-bracket[99,100] ident[100,115] colon[115,116] ident[116,125] semicolon[125,126] ident[126,141] colon[141,142] ident[142,151] whitespace[151,152] ident[152,158] right-curly-bracket[158,159] delim[159,160] ident[160,161] left-curly-bracket[161,162] ident[162,167] colon[167,168] dimension[168,171|168,169|169,171]integer whitespace[171,172] dimension[172,175|172,173|173,175]integer right-curly-bracket[175,176] delim[176,177] ident[177,178] left-curly-bracket[178,179] delim[179,180] delim[180,181] ident[181,182] left-curly-bracket[182,183] ident[183,186] colon[186,187] number[187,188]integer right-curly-bracket[188,189] right-curly-bracket[189,190] end=190
```

## parses: tree

```
Stylesheet[0,190]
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
  rules[2]: AtRule[59,78] name="layer" name[60,65] block[67,78]
    prelude[0]: Whitespace[65,66] value=" "
    prelude[1]: Ident[66,67] value="x"
    rules: QualifiedRule[68,77] block[70,77]
      prelude[0]: Delim[68,69] value="."
      prelude[1]: Ident[69,70] value="d"
      declarations: Declaration[71,76] name="top" name[71,74] value[75,76]
        value: Number[75,76] value=0 integer value[75,76]
  rules[3]: AtRule[78,97] name="layer" name[79,84] block[86,97]
    prelude[0]: Whitespace[84,85] value=" "
    prelude[1]: Ident[85,86] value="x"
    rules: QualifiedRule[87,96] block[89,96]
      prelude[0]: Delim[87,88] value="."
      prelude[1]: Ident[88,89] value="e"
      declarations: Declaration[90,95] name="top" name[90,93] value[94,95]
        value: Number[94,95] value=0 integer value[94,95]
  rules[4]: QualifiedRule[97,159] block[99,159]
    prelude[0]: Delim[97,98] value="."
    prelude[1]: Ident[98,99] value="f"
    declarations[0]: Declaration[100,125] name="text-decoration" name[100,115] value[116,125]
      value: Ident[116,125] value="underline"
    declarations[1]: Declaration[126,158] name="text-decoration" name[126,141] value[142,158]
      value[0]: Ident[142,151] value="underline"
      value[1]: Whitespace[151,152] value=" "
      value[2]: Ident[152,158] value="dotted"
  rules[5]: QualifiedRule[159,176] block[161,176]
    prelude[0]: Delim[159,160] value="."
    prelude[1]: Ident[160,161] value="g"
    declarations: Declaration[162,175] name="inset" name[162,167] value[168,175]
      value[0]: Dimension[168,171] name="px" value=1 integer name[169,171] value[168,169]
      value[1]: Whitespace[171,172] value=" "
      value[2]: Dimension[172,175] name="px" value=2 integer name[173,175] value[172,173]
  rules[6]: QualifiedRule[176,190] block[178,190]
    prelude[0]: Delim[176,177] value="."
    prelude[1]: Ident[177,178] value="h"
    rules: QualifiedRule[179,189] block[182,189]
      prelude[0]: Delim[179,180] value=">"
      prelude[1]: Delim[180,181] value="."
      prelude[2]: Ident[181,182] value="i"
      declarations: Declaration[183,188] name="top" name[183,186] value[187,188]
        value: Number[187,188] value=0 integer value[187,188]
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
  .d {
    top: 0;
  }
}
@layer x {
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
.a{color:red;.b{color:blue}}.c{color:light-dark(#fff,#000)}@layer x{.d{top:0}}@layer x{.e{top:0}}.f{text-decoration:underline;text-decoration:underline dotted}.g{inset:1px 2px}.h{>.i{top:0}}
```
