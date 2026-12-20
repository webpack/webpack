## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] left-square-bracket[13,14] ident[14,22] right-square-bracket[22,23] comma[23,24] whitespace[24,26] left-square-bracket[26,27] ident[27,31] delim[31,32] string[32,42|33,41] right-square-bracket[42,43] left-square-bracket[43,44] ident[44,52] right-square-bracket[52,53] whitespace[53,54] left-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[0,56]
  rules: QualifiedRule[0,56] block[54,56]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: SimpleBlock[13,23] value="["
      value: Ident[14,22] value="disabled"
    prelude[2]: Comma[23,24] value=","
    prelude[3]: Whitespace[24,26] value=" \n"
    prelude[4]: SimpleBlock[26,43] value="["
      value[0]: Ident[27,31] value="type"
      value[1]: Delim[31,32] value="="
      value[2]: String[32,42] value="password" value[33,41]
    prelude[5]: SimpleBlock[43,53] value="["
      value: Ident[44,52] value="disabled"
    prelude[6]: Whitespace[53,54] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"][disabled],
[type="password"][disabled] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"][disabled], 
[type="password"][disabled] {}
```
