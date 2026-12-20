## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] colon[5,6] ident[6,12] whitespace[12,13] delim[13,14] whitespace[14,15] delim[15,16] ident[16,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: QualifiedRule[0,22] block[20,22]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Colon[5,6] value=":"
    prelude[4]: Ident[6,12] value="v-deep"
    prelude[5]: Whitespace[12,13] value=" "
    prelude[6]: Delim[13,14] value=">"
    prelude[7]: Whitespace[14,15] value=" "
    prelude[8]: Delim[15,16] value="."
    prelude[9]: Ident[16,19] value="bar"
    prelude[10]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo::v-deep > .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo::v-deep > .bar {}
```
