## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,16] comma[16,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,33|30,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="media" name[1,6] block[35,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,16] value="print"
    prelude[4]: Comma[16,17] value=","
    prelude[5]: Whitespace[17,18] value=" "
    prelude[6]: SimpleBlock[18,34] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,33] name="px" value=1 integer name[31,33] value[30,31]
    prelude[7]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not print, (min-width: 1px) {
}

```

## prints {"mode":"copy"}: code

```
@media not print, (min-width: 1px) {}
```
