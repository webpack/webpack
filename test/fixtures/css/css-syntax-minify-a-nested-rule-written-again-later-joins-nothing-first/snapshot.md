## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] ident[3,4] left-curly-bracket[4,5] ident[5,6] colon[6,7] ident[7,8] right-curly-bracket[8,9] ident[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] dimension[17,21|17,19|19,21]number right-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] ident[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] whitespace[29,30] delim[30,31] ident[31,32] left-curly-bracket[32,33] ident[33,34] left-curly-bracket[34,35] ident[35,36] colon[36,37] ident[37,38] right-curly-bracket[38,39] ident[39,40] left-curly-bracket[40,41] ident[41,42] colon[42,43] ident[43,44] right-curly-bracket[44,45] ident[45,46] left-curly-bracket[46,47] ident[47,52] colon[52,53] dimension[53,57|53,55|55,57]number right-curly-bracket[57,58] ident[58,59] left-curly-bracket[59,60] ident[60,61] colon[61,62] ident[62,63] right-curly-bracket[63,64] right-curly-bracket[64,65] whitespace[65,66] delim[66,67] ident[67,68] left-curly-bracket[68,69] at-keyword[69,75|70,75] whitespace[75,76] ident[76,77] left-curly-bracket[77,78] ident[78,79] left-curly-bracket[79,80] ident[80,81] colon[81,82] ident[82,83] right-curly-bracket[83,84] right-curly-bracket[84,85] ident[85,86] left-curly-bracket[86,87] ident[87,88] colon[88,89] ident[89,90] right-curly-bracket[90,91] at-keyword[91,97|92,97] whitespace[97,98] ident[98,99] left-curly-bracket[99,100] ident[100,101] left-curly-bracket[101,102] ident[102,103] colon[103,104] ident[104,105] right-curly-bracket[105,106] right-curly-bracket[106,107] right-curly-bracket[107,108] whitespace[108,109] end=109
```

## parses: tree

```
Stylesheet[0,109]
  rules[0]: QualifiedRule[0,29] block[2,29]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="p"
    rules[0]: QualifiedRule[3,9] block[4,9]
      prelude: Ident[3,4] value="a"
      declarations: Declaration[5,8] name="b" name[5,6] value[7,8]
        value: Ident[7,8] value="c"
    rules[1]: QualifiedRule[9,22] block[10,22]
      prelude: Ident[9,10] value="a"
      declarations: Declaration[11,21] name="width" name[11,16] value[17,21]
        value: Dimension[17,21] name="px" value=0.5 name[19,21] value[17,19]
    rules[2]: QualifiedRule[22,28] block[23,28]
      prelude: Ident[22,23] value="a"
      declarations: Declaration[24,27] name="b" name[24,25] value[26,27]
        value: Ident[26,27] value="c"
  rules[1]: QualifiedRule[30,65] block[32,65]
    prelude[0]: Delim[30,31] value="."
    prelude[1]: Ident[31,32] value="q"
    rules[0]: QualifiedRule[33,39] block[34,39]
      prelude: Ident[33,34] value="x"
      declarations: Declaration[35,38] name="y" name[35,36] value[37,38]
        value: Ident[37,38] value="z"
    rules[1]: QualifiedRule[39,45] block[40,45]
      prelude: Ident[39,40] value="a"
      declarations: Declaration[41,44] name="b" name[41,42] value[43,44]
        value: Ident[43,44] value="c"
    rules[2]: QualifiedRule[45,58] block[46,58]
      prelude: Ident[45,46] value="a"
      declarations: Declaration[47,57] name="width" name[47,52] value[53,57]
        value: Dimension[53,57] name="px" value=0.5 name[55,57] value[53,55]
    rules[3]: QualifiedRule[58,64] block[59,64]
      prelude: Ident[58,59] value="a"
      declarations: Declaration[60,63] name="b" name[60,61] value[62,63]
        value: Ident[62,63] value="c"
  rules[2]: QualifiedRule[66,108] block[68,108]
    prelude[0]: Delim[66,67] value="."
    prelude[1]: Ident[67,68] value="r"
    rules[0]: AtRule[69,85] name="media" name[70,75] block[77,85]
      prelude[0]: Whitespace[75,76] value=" "
      prelude[1]: Ident[76,77] value="x"
      rules: QualifiedRule[78,84] block[79,84]
        prelude: Ident[78,79] value="a"
        declarations: Declaration[80,83] name="b" name[80,81] value[82,83]
          value: Ident[82,83] value="c"
    rules[1]: QualifiedRule[85,91] block[86,91]
      prelude: Ident[85,86] value="a"
      declarations: Declaration[87,90] name="d" name[87,88] value[89,90]
        value: Ident[89,90] value="e"
    rules[2]: AtRule[91,107] name="media" name[92,97] block[99,107]
      prelude[0]: Whitespace[97,98] value=" "
      prelude[1]: Ident[98,99] value="x"
      rules: QualifiedRule[100,106] block[101,106]
        prelude: Ident[100,101] value="a"
        declarations: Declaration[102,105] name="b" name[102,103] value[104,105]
          value: Ident[104,105] value="c"
```

## prints {"mode":"beautify"}: code

```
.p {
  a {
    b: c;
  }
  a {
    width: 0.5px;
  }
  a {
    b: c;
  }
}
.q {
  x {
    y: z;
  }
  a {
    b: c;
  }
  a {
    width: 0.5px;
  }
  a {
    b: c;
  }
}
.r {
  @media x {
    a {
      b: c;
    }
  }
  a {
    d: e;
  }
  @media x {
    a {
      b: c;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.p{a{width:.5px;b:c}}.q{x{y:z}a{width:.5px;b:c}}.r{a{d:e}@media x{a{b:c}}}
```

## prints {"mode":"copy"}: code

```
.p{a{b:c}a{width:.5px}a{b:c}}
.q{x{y:z}a{b:c}a{width:.5px}a{b:c}}
.r{@media x{a{b:c}}a{d:e}@media x{a{b:c}}}

```
