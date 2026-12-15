## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] left-curly-bracket[5,6] whitespace[6,7] delim[7,8] ident[8,11] whitespace[11,12] left-curly-bracket[12,13] whitespace[13,14] delim[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] whitespace[21,22] right-curly-bracket[22,23] whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[5,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    rules: QualifiedRule[7,23] block[12,23]
      prelude[0]: Delim[7,8] value="."
      prelude[1]: Ident[8,11] value="bar"
      prelude[2]: Whitespace[11,12] value=" "
      rules: QualifiedRule[14,21] block[19,21]
        prelude[0]: Delim[14,15] value="."
        prelude[1]: Ident[15,18] value="baz"
        prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo {
  .bar {
    .baz {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.foo { .bar { .baz {} } }
```
