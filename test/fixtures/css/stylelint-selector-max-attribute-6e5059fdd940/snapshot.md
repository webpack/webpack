## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,22] right-square-bracket[22,23] colon[23,24] ident[24,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: QualifiedRule[0,32] block[30,32]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: SimpleBlock[13,23] value="["
      value: Ident[14,22] value="disabled"
    prelude[2]: Colon[23,24] value=":"
    prelude[3]: Ident[24,29] value="hover"
    prelude[4]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][disabled]:hover {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][disabled]:hover {}
```
