## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,13] whitespace[13,14] delim[14,15] delim[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[22,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,13] value="width"
      value[1]: Whitespace[13,14] value=" "
      value[2]: Delim[14,15] value=">"
      value[3]: Delim[15,16] value="="
      value[4]: Whitespace[16,17] value=" "
      value[5]: Dimension[17,20] name="px" value=1 integer name[18,20] value[17,18]
    prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (width >= 1px) {
}

```

## prints {"mode":"copy"}: code

```
@media (width >= 1px) {}
```
