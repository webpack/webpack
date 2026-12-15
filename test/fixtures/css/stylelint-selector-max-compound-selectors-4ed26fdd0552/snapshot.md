## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] colon[5,6] colon[6,7] ident[7,13] whitespace[13,14] delim[14,15] ident[15,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: QualifiedRule[0,21] block[19,21]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Colon[5,6] value=":"
    prelude[4]: Colon[6,7] value=":"
    prelude[5]: Ident[7,13] value="v-deep"
    prelude[6]: Whitespace[13,14] value=" "
    prelude[7]: Delim[14,15] value="."
    prelude[8]: Ident[15,18] value="bar"
    prelude[9]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo ::v-deep .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo ::v-deep .bar {}
```
