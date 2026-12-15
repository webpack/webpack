## tokenizes: tokens

```
delim[0,1] ident[1,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] delim[12,13] ident[13,20] whitespace[20,21] delim[21,22] ident[22,27] whitespace[27,28] ident[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[30,32]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,6] value="thing"
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,10] value="div"
    prelude[4]: Comma[10,11] value=","
    prelude[5]: Whitespace[11,12] value="\n"
    prelude[6]: Delim[12,13] value="."
    prelude[7]: Ident[13,20] value="burgers"
    prelude[8]: Whitespace[20,21] value=" "
    prelude[9]: Delim[21,22] value="."
    prelude[10]: Ident[22,27] value="bacon"
    prelude[11]: Whitespace[27,28] value=" "
    prelude[12]: Ident[28,29] value="a"
    prelude[13]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
.thing div,
.burgers .bacon a {
}

```

## prints {"mode":"copy"}: code

```
.thing div,
.burgers .bacon a {}
```
