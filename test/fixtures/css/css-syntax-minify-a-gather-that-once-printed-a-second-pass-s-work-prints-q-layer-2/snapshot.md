## tokenizes: tokens

```
delim[0,1] ident[1,2] left-curly-bracket[2,3] at-keyword[3,9|4,9] whitespace[9,10] ident[10,11] left-curly-bracket[11,12] ident[12,13] comma[13,14] ident[14,15] left-curly-bracket[15,16] ident[16,17] colon[17,18] ident[18,19] right-curly-bracket[19,20] right-curly-bracket[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] ident[25,26] right-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[0,28] block[2,28]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,2] value="q"
    rules[0]: AtRule[3,21] name="layer" name[4,9] block[11,21]
      prelude[0]: Whitespace[9,10] value=" "
      prelude[1]: Ident[10,11] value="x"
      rules: QualifiedRule[12,20] block[15,20]
        prelude[0]: Ident[12,13] value="a"
        prelude[1]: Comma[13,14] value=","
        prelude[2]: Ident[14,15] value="e"
        declarations: Declaration[16,19] name="b" name[16,17] value[18,19]
          value: Ident[18,19] value="c"
    rules[1]: QualifiedRule[21,27] block[22,27]
      prelude: Ident[21,22] value="t"
      declarations: Declaration[23,26] name="u" name[23,24] value[25,26]
        value: Ident[25,26] value="v"
```

## prints {"mode":"beautify"}: code

```
.q {
  @layer x {
    a,
    e {
      b: c;
    }
  }
  t {
    u: v;
  }
}

```

## prints {"mode":"minify"}: code

```
.q{@layer x{a,e{b:c}}t{u:v}}
```

## prints {"mode":"copy"}: code

```
.q{@layer x{a,e{b:c}}t{u:v}}
```
