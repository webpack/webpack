## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] colon[5,6] ident[6,12] whitespace[12,13] delim[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Colon[5,6] value=":"
    prelude[4]: Ident[6,12] value="v-deep"
    prelude[5]: Whitespace[12,13] value=" "
    prelude[6]: Delim[13,14] value="."
    prelude[7]: Ident[14,17] value="bar"
    prelude[8]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo::v-deep .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo::v-deep .bar {}
```
