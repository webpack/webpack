## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,32] whitespace[32,33] delim[33,34] whitespace[34,35] dimension[35,42|35,39|39,42]integer right-parenthesis[42,43] whitespace[43,44] left-curly-bracket[44,45] right-curly-bracket[45,46] end=46
```

## parses: tree

```
Stylesheet[0,46]
  rules: AtRule[0,46] name="media" name[1,6] block[44,46]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,43] value="("
      value[0]: Ident[19,32] value="-webkit-width"
      value[1]: Whitespace[32,33] value=" "
      value[2]: Delim[33,34] value="="
      value[3]: Whitespace[34,35] value=" "
      value[4]: Dimension[35,42] name="khz" value=1000 integer name[39,42] value[35,39]
    prelude[6]: Whitespace[43,44] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (-webkit-width = 1000kHz) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (-webkit-width = 1000khz) {}
```
