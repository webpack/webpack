## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-parenthesis[17,18] ident[18,32] colon[32,33] whitespace[33,34] dimension[34,39|34,35|35,39]integer right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] whitespace[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[0,44]
  rules: AtRule[0,44] name="media" name[1,6] block[41,44]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,40] value="("
      value[0]: Ident[18,32] value="min-resolution"
      value[1]: Colon[32,33] value=":"
      value[2]: Whitespace[33,34] value=" "
      value[3]: Dimension[34,39] name="dppx" value=0 integer name[35,39] value[34,35]
    prelude[6]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print and (min-resolution: 0dppx) {
}

```

## prints {"mode":"copy"}: code

```
@media print and (min-resolution: 0dppx) { }
```
