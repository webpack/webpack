## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,33] colon[33,34] whitespace[34,36] dimension[36,40|36,37|37,40]integer right-parenthesis[40,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[42,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,41] value="("
      value[0]: Ident[19,33] value="min-resolution"
      value[1]: Colon[33,34] value=":"
      value[2]: Whitespace[34,36] value="  "
      value[3]: Dimension[36,40] name="dpi" value=2 integer name[37,40] value[36,37]
    prelude[6]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-resolution: 2dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-resolution:  2dpi) {}
```
