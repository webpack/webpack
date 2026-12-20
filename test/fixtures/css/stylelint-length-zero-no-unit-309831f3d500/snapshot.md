## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] whitespace[14,15] delim[15,16] whitespace[16,17] dimension[17,20|17,18|18,20]integer right-parenthesis[20,21] whitespace[21,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[22,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,21] value="("
      value[0]: Ident[8,14] value="height"
      value[1]: Whitespace[14,15] value=" "
      value[2]: Delim[15,16] value=">"
      value[3]: Whitespace[16,17] value=" "
      value[4]: Dimension[17,20] name="px" value=0 integer name[18,20] value[17,18]
    prelude[2]: Whitespace[21,22] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (height > 0px) {
}

```

## prints {"mode":"copy"}: code

```
@media (height > 0px) {}
```
