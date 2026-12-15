## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,11] colon[11,12] ident[12,27] whitespace[27,28] left-curly-bracket[28,29] whitespace[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules: QualifiedRule[0,31] block[28,31]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,11] value="selection"
    prelude[3]: Colon[11,12] value=":"
    prelude[4]: Ident[12,27] value="window-inactive"
    prelude[5]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
::selection:window-inactive {
}

```

## prints {"mode":"copy"}: code

```
::selection:window-inactive { }
```
