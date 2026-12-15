## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,16] comma[16,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] whitespace[24,25] delim[25,26] delim[26,27] whitespace[27,28] dimension[28,31|28,29|29,31]integer right-parenthesis[31,32] whitespace[32,33] left-curly-bracket[33,34] right-curly-bracket[34,35] end=35
```

## parses: tree

```
Stylesheet[0,35]
  rules: AtRule[0,35] name="media" name[1,6] block[33,35]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,16] value="print"
    prelude[4]: Comma[16,17] value=","
    prelude[5]: Whitespace[17,18] value=" "
    prelude[6]: SimpleBlock[18,32] value="("
      value[0]: Ident[19,24] value="width"
      value[1]: Whitespace[24,25] value=" "
      value[2]: Delim[25,26] value=">"
      value[3]: Delim[26,27] value="="
      value[4]: Whitespace[27,28] value=" "
      value[5]: Dimension[28,31] name="px" value=1 integer name[29,31] value[28,29]
    prelude[7]: Whitespace[32,33] value=" "
```

## prints {"mode":"beautify"}: code

```
@media not print, (width >= 1px) {
}

```

## prints {"mode":"copy"}: code

```
@media not print, (width >= 1px) {}
```
