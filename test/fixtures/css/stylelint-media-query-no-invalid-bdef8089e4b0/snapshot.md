## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,17] whitespace[17,18] ident[18,21] whitespace[21,22] left-parenthesis[22,23] ident[23,32] colon[32,33] whitespace[33,34] dimension[34,39|34,37|37,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[41,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,17] value="screen"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: Ident[18,21] value="foo"
    prelude[6]: Whitespace[21,22] value=" "
    prelude[7]: SimpleBlock[22,40] value="("
      value[0]: Ident[23,32] value="min-width"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,39] name="px" value=300 integer name[37,39] value[34,37]
    prelude[8]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not screen foo (min-width: 300px) {
}

```

## prints {"mode":"copy"}: code

```
@media not screen foo (min-width: 300px) {}
```
