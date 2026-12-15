## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] whitespace[9,10] colon[10,11] colon[11,12] ident[12,18] whitespace[18,19] delim[19,20] ident[20,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Whitespace[9,10] value=" "
    prelude[6]: Colon[10,11] value=":"
    prelude[7]: Colon[11,12] value=":"
    prelude[8]: Ident[12,18] value="v-deep"
    prelude[9]: Whitespace[18,19] value=" "
    prelude[10]: Delim[19,20] value="."
    prelude[11]: Ident[20,23] value="baz"
    prelude[12]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar ::v-deep .baz {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar ::v-deep .baz {}
```
