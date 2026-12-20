## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] whitespace[15,16] dimension[16,19|16,17|17,19]integer right-parenthesis[19,20] comma[20,21] whitespace[21,22] left-parenthesis[22,23] ident[23,28] whitespace[28,29] delim[29,30] whitespace[30,31] dimension[31,34|31,32|32,34]integer right-parenthesis[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[36,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value="="
      value[3]: Whitespace[15,16] value=" "
      value[4]: Dimension[16,19] name="px" value=1 integer name[17,19] value[16,17]
    prelude[2]: Comma[20,21] value=","
    prelude[3]: Whitespace[21,22] value=" "
    prelude[4]: SimpleBlock[22,35] value="("
      value[0]: Ident[23,28] value="width"
      value[1]: Whitespace[28,29] value=" "
      value[2]: Delim[29,30] value="="
      value[3]: Whitespace[30,31] value=" "
      value[4]: Dimension[31,34] name="px" value=2 integer name[32,34] value[31,32]
    prelude[5]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width = 1px), (width = 2px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width = 1px), (width = 2px) {}
```
