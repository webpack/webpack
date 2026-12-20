## tokenizes: tokens

```
delim[0,1] ident[1,5] colon[5,6] colon[6,7] ident[7,31] colon[31,32] ident[32,42] colon[42,43] ident[43,52] whitespace[52,53] left-curly-bracket[53,54] right-curly-bracket[54,55] end=55
```

## parses: tree

```
Stylesheet[0,55]
  rules: QualifiedRule[0,55] block[53,55]
    prelude[0]: Delim[0,1] value="."
    prelude[1]: Ident[1,5] value="test"
    prelude[2]: Colon[5,6] value=":"
    prelude[3]: Colon[6,7] value=":"
    prelude[4]: Ident[7,31] value="-webkit-scrollbar-button"
    prelude[5]: Colon[31,32] value=":"
    prelude[6]: Ident[32,42] value="horizontal"
    prelude[7]: Colon[42,43] value=":"
    prelude[8]: Ident[43,52] value="decrement"
    prelude[9]: Whitespace[52,53] value=" "
```

## prints {"mode":"beautify"}: code

```
.test::-webkit-scrollbar-button:horizontal:decrement {
}

```

## prints {"mode":"copy"}: code

```
.test::-webkit-scrollbar-button:horizontal:decrement {}
```
