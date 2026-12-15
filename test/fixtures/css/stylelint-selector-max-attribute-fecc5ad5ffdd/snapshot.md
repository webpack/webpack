## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,22] right-square-bracket[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: SimpleBlock[13,23] value="["
      value: Ident[14,22] value="disabled"
    prelude[2]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][disabled] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][disabled] {}
```
