## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] left-curly-bracket[10,11] at-keyword[11,19|12,19] left-curly-bracket[19,20] delim[20,21] ident[21,22] left-curly-bracket[22,23] ident[23,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] right-curly-bracket[29,30] at-keyword[30,38|31,38] left-curly-bracket[38,39] delim[39,40] ident[40,41] left-curly-bracket[41,42] ident[42,43] colon[43,44] ident[44,48] right-curly-bracket[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
  rules: AtRule[0,51] name="media" name[1,6] block[10,51]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="all"
    rules[0]: AtRule[11,30] name="layer" name[12,19] block[19,30]
      rules: QualifiedRule[20,29] block[22,29]
        prelude[0]: Delim[20,21] value="."
        prelude[1]: Ident[21,22] value="a"
        declarations: Declaration[23,28] name="c" name[23,24] value[25,28]
          value: Ident[25,28] value="red"
    rules[1]: AtRule[30,50] name="layer" name[31,38] block[38,50]
      rules: QualifiedRule[39,49] block[41,49]
        prelude[0]: Delim[39,40] value="."
        prelude[1]: Ident[40,41] value="a"
        declarations: Declaration[42,48] name="c" name[42,43] value[44,48]
          value: Ident[44,48] value="blue"
```

## prints {"mode":"beautify"}: code

```
@media all {
  @l\61yer {
    .a {
      c: red;
    }
  }
  @l\61yer {
    .a {
      c: blue;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@media all{@layer{.a{c:red}}@layer{.a{c:blue}}}
```

## prints {"mode":"copy"}: code

```
@media all{@l\61yer{.a{c:red}}@l\61yer{.a{c:blue}}}
```
