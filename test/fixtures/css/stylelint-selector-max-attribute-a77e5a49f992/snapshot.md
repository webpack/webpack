## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] whitespace[13,14] left-square-bracket[14,15] ident[15,19] delim[19,20] string[20,28|21,27] right-square-bracket[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[30,32]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Whitespace[13,14] value=" "
    prelude[2]: SimpleBlock[14,29] value="["
      value[0]: Ident[15,19] value="type"
      value[1]: Delim[19,20] value="="
      value[2]: String[20,28] value="number" value[21,27]
    prelude[3]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"] [type="number"] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"] [type="number"] {}
```
