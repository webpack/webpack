## tokenizes: tokens

```
colon[0,1] colon[1,2] ident[2,25] colon[25,26] ident[26,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[42,45]
    prelude[0]: Colon[0,1] value=":"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Ident[2,25] value="-webkit-scrollbar-thumb"
    prelude[3]: Colon[25,26] value=":"
    prelude[4]: Ident[26,41] value="window-inactive"
    prelude[5]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
::-webkit-scrollbar-thumb:window-inactive {
}

```

## prints {"mode":"copy"}: code

```
::-webkit-scrollbar-thumb:window-inactive { }
```
