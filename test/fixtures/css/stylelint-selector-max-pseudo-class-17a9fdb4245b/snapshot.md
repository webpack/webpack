## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] ident[5,15] whitespace[15,16] left-curly-bracket[16,17] whitespace[17,18] delim[18,19] ident[19,22] colon[22,23] ident[23,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] delim[37,38] ident[38,41] colon[41,42] ident[42,49] whitespace[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[16,56]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Ident[5,15] value="last-child"
    prelude[4]: Whitespace[15,16] value=" "
    rules: QualifiedRule[18,54] block[35,54]
      prelude[0]: Delim[18,19] value="."
      prelude[1]: Ident[19,22] value="bar"
      prelude[2]: Colon[22,23] value=":"
      prelude[3]: Ident[23,34] value="first-child"
      prelude[4]: Whitespace[34,35] value=" "
      rules: QualifiedRule[37,52] block[50,52]
        prelude[0]: Delim[37,38] value="."
        prelude[1]: Ident[38,41] value="baz"
        prelude[2]: Colon[41,42] value=":"
        prelude[3]: Ident[42,49] value="visited"
        prelude[4]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:last-child {
  .bar:first-child {
    .baz:visited {
    }
  }
}

```

## prints {"mode":"copy"}: code

```
.foo:last-child { .bar:first-child { .baz:visited {} } }
```
