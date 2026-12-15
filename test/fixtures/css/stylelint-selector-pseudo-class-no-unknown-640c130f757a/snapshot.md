## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,26] colon[26,27] ident[27,37] colon[37,38] ident[38,47] whitespace[47,48] left-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[0,50] block[48,50]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,26] value="-webkit-scrollbar-button"
    prelude[3]: Colon[26,27] value=":"
    prelude[4]: Ident[27,37] value="horizontal"
    prelude[5]: Colon[37,38] value=":"
    prelude[6]: Ident[38,47] value="decrement"
    prelude[7]: Whitespace[47,48] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar-button:horizontal:decrement {
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar-button:horizontal:decrement {}
```
