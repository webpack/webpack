## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-curly-bracket[7,8] whitespace[8,9] at-keyword[9,15|10,15] whitespace[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] whitespace[25,26] ident[26,31] colon[31,32] whitespace[32,33] ident[33,36] semicolon[36,37] whitespace[37,38] right-curly-bracket[38,39] whitespace[39,40] right-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="layer" name[1,6] block[7,43]
    prelude: Whitespace[6,7] value=" "
    rules: AtRule[9,41] name="media" name[10,15] block[20,41]
      prelude[0]: Whitespace[15,16] value=" "
      prelude[1]: Ident[16,19] value="all"
      prelude[2]: Whitespace[19,20] value=" "
      rules: QualifiedRule[22,39] block[24,39]
        prelude[0]: Ident[22,23] value="a"
        prelude[1]: Whitespace[23,24] value=" "
        declarations: Declaration[26,36] name="color" name[26,31] value[33,36]
          value: Ident[33,36] value="red"
```

## prints {"mode":"beautify"}: code

```
@layer {
  @media all {
    a {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
@layer{@media all{a{color:red}}}
```

## prints {"mode":"copy"}: code

```
@layer { @media all { a { color: red; } } }
```
