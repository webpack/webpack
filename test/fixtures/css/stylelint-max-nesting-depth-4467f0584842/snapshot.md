## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] whitespace[7,8] delim[8,9] ident[9,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] delim[23,24] ident[24,37] whitespace[37,38] left-curly-bracket[38,39] whitespace[39,40] ident[40,43] colon[43,44] whitespace[44,45] number[45,46]integer semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] right-curly-bracket[49,50] right-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: QualifiedRule[0,52] block[2,52]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules: QualifiedRule[4,51] block[6,51]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Whitespace[5,6] value=" "
      rules: QualifiedRule[8,50] block[21,50]
        prelude[0]: Delim[8,9] value="."
        prelude[1]: Ident[9,20] value="my-selector"
        prelude[2]: Whitespace[20,21] value=" "
        rules: QualifiedRule[23,49] block[38,49]
          prelude[0]: Delim[23,24] value="."
          prelude[1]: Ident[24,37] value="some-selector"
          prelude[2]: Whitespace[37,38] value=" "
          declarations: Declaration[40,46] name="top" name[40,43] value[45,46]
            value: Number[45,46] value=0 integer value[45,46]
```

## prints {"mode":"beautify"}: code

```
a {
  b {
    .my-selector {
      .some-selector {
        top: 0;
      }
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b{.my-selector{.some-selector{top:0}}}}
```

## prints {"mode":"copy"}: code

```
a { b { .my-selector { .some-selector { top: 0; }}}}
```
