## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] dimension[29,32|29,30|30,32]integer right-parenthesis[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] end=36
```

## parses: tree

```
Stylesheet[0,36]
  rules: AtRule[0,36] name="media" name[1,6] block[34,36]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,33] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Dimension[29,32] name="�" value=0 integer name[30,32] value[29,30]
    prelude[6]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 0\0) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-width:0\0) {}
```
