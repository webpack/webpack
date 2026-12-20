## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] comma[13,14] whitespace[14,16] left-square-bracket[16,17] ident[17,21] delim[21,22] string[22,30|23,29] right-square-bracket[30,31] whitespace[31,32] left-curly-bracket[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: QualifiedRule[0,34] block[32,34]
    prelude[0]: SimpleBlock[0,13] value="["
      value[0]: Ident[1,5] value="type"
      value[1]: Delim[5,6] value="="
      value[2]: String[6,12] value="text" value[7,11]
    prelude[1]: Comma[13,14] value=","
    prelude[2]: Whitespace[14,16] value=" \n"
    prelude[3]: SimpleBlock[16,31] value="["
      value[0]: Ident[17,21] value="type"
      value[1]: Delim[21,22] value="="
      value[2]: String[22,30] value="number" value[23,29]
    prelude[4]: Whitespace[31,32] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"],
[type="number"] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"], 
[type="number"] {}
```
