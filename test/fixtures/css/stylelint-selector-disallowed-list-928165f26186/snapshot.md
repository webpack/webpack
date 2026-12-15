## tokenizes: tokens

```
delim[0,1] ident[1,4] colon[4,5] ident[5,10] whitespace[10,11] delim[11,12] whitespace[12,13] delim[13,14] ident[14,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Colon[4,5] value=":"
    prelude[3]: Ident[5,10] value="hover"
    prelude[4]: Whitespace[10,11] value=" "
    prelude[5]: Delim[11,12] value=">"
    prelude[6]: Whitespace[12,13] value=" "
    prelude[7]: Delim[13,14] value="."
    prelude[8]: Ident[14,17] value="bar"
    prelude[9]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo:hover > .bar {
}

```

## prints {"mode":"copy"}: code

```
.foo:hover > .bar {}
```
