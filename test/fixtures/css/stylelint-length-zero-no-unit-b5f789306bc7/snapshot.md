## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-parenthesis[17,18] ident[18,32] colon[32,33] whitespace[33,34] dimension[34,38|34,35|35,38]integer right-parenthesis[38,39] whitespace[39,40] left-curly-bracket[40,41] whitespace[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[40,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,39] value="("
      value[0]: Ident[18,32] value="min-resolution"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,38] name="DPI" value=0 integer name[35,38] value[34,35]
    prelude[6]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print and (min-resolution: 0dpi) {
}

```

## prints {"mode":"copy"}: code

```
@media print and (min-resolution: 0DPI) { }
```
