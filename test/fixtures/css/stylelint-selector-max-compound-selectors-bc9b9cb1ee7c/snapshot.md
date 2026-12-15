## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] colon[7,8] colon[8,9] ident[9,15] whitespace[15,16] delim[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: QualifiedRule[0,23] block[21,23]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Colon[7,8] value=":"
    prelude[6]: Colon[8,9] value=":"
    prelude[7]: Ident[9,15] value="v-deep"
    prelude[8]: Whitespace[15,16] value=" "
    prelude[9]: Delim[16,17] value="."
    prelude[10]: Ident[17,20] value="bar"
    prelude[11]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > ::v-deep .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo > ::v-deep .bar {}
```
