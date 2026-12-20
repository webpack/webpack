## tokenizes: tokens

```
ident[0,5] colon[5,6] colon[6,7] ident[7,16] whitespace[16,17] delim[17,18] whitespace[18,19] ident[19,24] colon[24,25] colon[25,26] ident[26,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: QualifiedRule[0,45] block[43,45]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Colon[5,6] value=":"
    prelude[2]: Colon[6,7] value=":"
    prelude[3]: Ident[7,16] value="-ms-clear"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: Delim[17,18] value="+"
    prelude[6]: Whitespace[18,19] value=" "
    prelude[7]: Ident[19,24] value="input"
    prelude[8]: Colon[24,25] value=":"
    prelude[9]: Colon[25,26] value=":"
    prelude[10]: Ident[26,42] value="-moz-placeholder"
    prelude[11]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
input::-ms-clear + input::-moz-placeholder {
}

```

## prints {"mode":"copy"}: code

```
input::-ms-clear + input::-moz-placeholder {}
```
