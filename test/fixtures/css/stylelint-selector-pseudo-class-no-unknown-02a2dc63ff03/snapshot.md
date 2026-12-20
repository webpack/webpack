## tokenizes: tokens

```
colon[0,1] ident[1,11] colon[11,12] ident[12,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: QualifiedRule[0,24] block[22,24]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Ident[1,11] value="horizontal"
    prelude[2]: Colon[11,12] value=":"
    prelude[3]: Ident[12,21] value="decrement"
    prelude[4]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
:horizontal:decrement {
}

```

## prints {"mode":"copy"}: code

```
:horizontal:decrement {}
```
