## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] colon[9,10] ident[10,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Colon[9,10] value=":"
    prelude[6]: Ident[10,21] value="first-child"
    prelude[7]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar:first-child {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar:first-child {}
```
