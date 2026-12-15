## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,36|30,34|34,36]integer right-parenthesis[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] end=40
```

## parses: tree

```
Stylesheet[0,40]
  rules: AtRule[0,40] name="media" name[1,6] block[38,40]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,37] value="("
      value[0]: Ident[19,28] value="max-witdh"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,36] name="px" value=1000 integer name[34,36] value[30,34]
    prelude[6]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (max-witdh: 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (max-witdh: 1000px) {}
```
