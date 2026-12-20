## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,25] colon[25,26] whitespace[26,27] dimension[27,31|27,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] whitespace[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[33,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,32] value="("
      value[0]: Ident[19,25] value="custom"
      value[1]: Colon[25,26] value=":"
      value[2]: Whitespace[26,27] value=" "
      value[3]: Dimension[27,31] name="px" value=10 integer name[29,31] value[27,29]
    prelude[6]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (custom: 10px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (custom: 10px) { }
```
