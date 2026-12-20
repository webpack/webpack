## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] colon[9,10] colon[10,11] ident[11,17] whitespace[17,18] delim[18,19] ident[19,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[23,25]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Colon[9,10] value=":"
    prelude[6]: Colon[10,11] value=":"
    prelude[7]: Ident[11,17] value="v-deep"
    prelude[8]: Whitespace[17,18] value=" "
    prelude[9]: Delim[18,19] value="."
    prelude[10]: Ident[19,22] value="baz"
    prelude[11]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar::v-deep .baz {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar::v-deep .baz {}
```
