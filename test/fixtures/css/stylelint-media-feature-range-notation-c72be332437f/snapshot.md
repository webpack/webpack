## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] comma[19,20] whitespace[20,21] left-parenthesis[21,22] ident[22,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[34,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
    prelude[2]: Comma[19,20] value=","
    prelude[3]: Whitespace[20,21] value=" "
    prelude[4]: SimpleBlock[21,33] value="("
      value[0]: Ident[22,27] value="width"
      value[1]: Colon[27,28] value=":"
      value[2]: Whitespace[28,29] value=" "
      value[3]: Dimension[29,32] name="px" value=2 integer name[30,32] value[29,30]
    prelude[5]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width: 1px), (width: 2px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width: 1px), (width: 2px) {}
```
