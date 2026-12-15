## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-parenthesis[17,18] ident[18,23] colon[23,24] whitespace[24,25] dimension[25,29|25,27|27,29]integer right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[31,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,30] value="("
      value[0]: Ident[18,23] value="width"
      value[1]: Colon[23,24] value=":"
      value[2]: Whitespace[24,25] value=" "
      value[3]: Dimension[25,29] name="em" value=50 integer name[27,29] value[25,27]
    prelude[6]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print and (width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media print and (width: 50em) {}
```
