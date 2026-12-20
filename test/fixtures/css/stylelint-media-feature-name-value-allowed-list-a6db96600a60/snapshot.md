## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,33] whitespace[33,34] delim[34,35] whitespace[35,37] dimension[37,41|37,38|38,41]integer right-parenthesis[41,42] whitespace[42,43] left-curly-bracket[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[43,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,42] value="("
      value[0]: Ident[19,33] value="min-resolution"
      value[1]: Whitespace[33,34] value=" "
      value[2]: Delim[34,35] value=">"
      value[3]: Whitespace[35,37] value="  "
      value[4]: Dimension[37,41] name="dpi" value=2 integer name[38,41] value[37,38]
    prelude[6]: Whitespace[42,43] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-resolution > 2dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-resolution >  2dpi) {}
```
