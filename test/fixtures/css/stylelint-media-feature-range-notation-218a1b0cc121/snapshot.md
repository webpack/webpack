## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] colon[13,14] whitespace[14,15] dimension[15,18|15,16|16,18]integer right-parenthesis[18,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[20,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,19] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Colon[13,14] value=":"
      value[2]: Whitespace[14,15] value=" "
      value[3]: Dimension[15,18] name="px" value=1 integer name[16,18] value[15,16]
    prelude[2]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width: 1px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width: 1px) {}
```
