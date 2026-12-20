## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,26] colon[26,27] ident[27,37] colon[37,38] ident[38,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
  rules: QualifiedRule[0,48] block[46,48]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,26] value="-webkit-scrollbar-button"
    prelude[3]: Colon[26,27] value=":"
    prelude[4]: Ident[27,37] value="horizontal"
    prelude[5]: Colon[37,38] value=":"
    prelude[6]: Ident[38,45] value="unknown"
    prelude[7]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar-button:horizontal:unknown {
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar-button:horizontal:unknown {}
```
