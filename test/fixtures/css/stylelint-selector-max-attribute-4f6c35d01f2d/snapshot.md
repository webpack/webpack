## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,12|7,11] right-square-bracket[12,13] comma[13,14] whitespace[14,16] left-square-bracket[16,17] ident[17,21] delim[21,22] string[22,30|23,29] right-square-bracket[30,31] left-square-bracket[31,32] ident[32,36] delim[36,37] string[37,46|38,45] right-square-bracket[46,47] left-square-bracket[47,48] ident[48,56] right-square-bracket[56,57] whitespace[57,58] left-curly-bracket[58,59] right-curly-bracket[59,60] end=60
```

## parses: tree

```
Stylesheet[0,60]
  rules: QualifiedRule[0,60] block[58,60]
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
    prelude[4]: SimpleBlock[31,47] value="["
      value[0]: Ident[32,36] value="name"
      value[1]: Delim[36,37] value="="
      value[2]: String[37,46] value="quality" value[38,45]
    prelude[5]: SimpleBlock[47,57] value="["
      value: Ident[48,56] value="disabled"
    prelude[6]: Whitespace[57,58] value=" "
```

## prints {"mode":"beautify"}: code

```
[type="text"],
[type="number"][name="quality"][disabled] {
}

```

## prints {"mode":"copy"}: code

```
[type="text"], 
[type="number"][name="quality"][disabled] {}
```
