## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,11] whitespace[11,12] ident[12,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,33] colon[33,34] whitespace[34,35] dimension[35,40|35,38|38,40]integer right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] whitespace[43,44] right-curly-bracket[44,45] end=45
```

## parses: tree

```
Stylesheet[0,45]
  rules: AtRule[0,45] name="media" name[1,6] block[42,45]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,11] value="only"
    prelude[2]: Whitespace[11,12] value=" "
    prelude[3]: Ident[12,18] value="screen"
    prelude[4]: Whitespace[18,19] value=" "
    prelude[5]: Ident[19,22] value="and"
    prelude[6]: Whitespace[22,23] value=" "
    prelude[7]: SimpleBlock[23,41] value="("
      value[0]: Ident[24,33] value="min-width"
      value[1]: Colon[33,34] value=":"
      value[2]: Whitespace[34,35] value=" "
      value[3]: Dimension[35,40] name="px" value=500 integer name[38,40] value[35,38]
    prelude[8]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@media only screen and (min-width: 500px) {
}

```

## prints {"mode":"copy"}: code

```
@media only screen and (min-width: 500px) { }
```
