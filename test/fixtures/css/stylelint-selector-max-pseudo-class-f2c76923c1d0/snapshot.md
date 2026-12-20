## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] whitespace[6,7] delim[7,8] ident[8,11] colon[11,12] ident[12,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value=">"
    prelude[4]: Whitespace[6,7] value=" "
    prelude[5]: Delim[7,8] value="."
    prelude[6]: Ident[8,11] value="bar"
    prelude[7]: Colon[11,12] value=":"
    prelude[8]: Ident[12,23] value="first-child"
    prelude[9]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo > .bar:first-child {
}

```

## prints {"mode":"copy"}: code

```
.foo > .bar:first-child {}
```
