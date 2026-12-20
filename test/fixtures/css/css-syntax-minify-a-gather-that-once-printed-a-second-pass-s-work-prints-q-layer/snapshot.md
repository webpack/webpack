## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] at-keyword[13,19|14,19] whitespace[19,20] ident[20,21] left-curly-bracket[21,22] ident[22,23] left-curly-bracket[23,24] ident[24,25] colon[25,26] ident[26,27] right-curly-bracket[27,28] right-curly-bracket[28,29] ident[29,30] left-curly-bracket[30,31] ident[31,32] colon[32,33] ident[33,34] right-curly-bracket[34,35] at-keyword[35,41|36,41] whitespace[41,42] ident[42,43] left-curly-bracket[43,44] ident[44,45] left-curly-bracket[45,46] ident[46,47] colon[47,48] ident[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="q"
    rules[0]: AtRule[3,13] name="layer" name[4,9] block[11,13]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="x"
    rules[1]: AtRule[13,29] name="layer" name[14,19] block[21,29]
      prelude[0]: Whitespace[19,20] value=" "
      prelude[1]: Ident[20,21] value="x"
      rules: QualifiedRule[22,28] block[23,28]
        prelude: Ident[22,23] value="a"
        declarations: Declaration[24,27] name="b" name[24,25] value[26,27]
          value: Ident[26,27] value="c"
    rules[2]: QualifiedRule[29,35] block[30,35]
      prelude: Ident[29,30] value="t"
      declarations: Declaration[31,34] name="u" name[31,32] value[33,34]
        value: Ident[33,34] value="v"
    rules[3]: AtRule[35,51] name="layer" name[36,41] block[43,51]
      prelude[0]: Whitespace[41,42] value=" "
      prelude[1]: Ident[42,43] value="x"
      rules: QualifiedRule[44,50] block[45,50]
        prelude: Ident[44,45] value="e"
        declarations: Declaration[46,49] name="b" name[46,47] value[48,49]
          value: Ident[48,49] value="c"
```

## prints {"mode":"beautify"}: code

```
.q {
  @layer x {
  }
  @layer x {
    a {
      b: c;
    }
  }
  t {
    u: v;
  }
  @layer x {
    e {
      b: c;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
.q{@layer x{a,e{b:c}}t{u:v}}
```

## prints {"mode":"copy"}: code

```
.q{@layer x{}@layer x{a{b:c}}t{u:v}@layer x{e{b:c}}}
```
