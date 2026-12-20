## tokenizes: tokens

```
delim[0,1] ident[1,4] whitespace[4,5] delim[5,6] ident[6,9] colon[9,10] ident[10,21] colon[21,22] ident[22,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,4] value="foo"
    prelude[2]: Whitespace[4,5] value=" "
    prelude[3]: Delim[5,6] value="."
    prelude[4]: Ident[6,9] value="bar"
    prelude[5]: Colon[9,10] value=":"
    prelude[6]: Ident[10,21] value="first-child"
    prelude[7]: Colon[21,22] value=":"
    prelude[8]: Ident[22,27] value="hover"
    prelude[9]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
.foo .bar:first-child:hover {
}

```

## prints {"mode":"copy"}: code

```
.foo .bar:first-child:hover {}
```
