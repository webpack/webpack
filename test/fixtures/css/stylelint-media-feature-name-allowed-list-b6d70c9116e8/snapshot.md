## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,12] whitespace[12,13] ident[13,16] whitespace[16,17] left-parenthesis[17,18] ident[18,27] colon[27,28] whitespace[28,29] dimension[29,33|29,31|31,33]integer right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] whitespace[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[35,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,12] value="print"
    prelude[2]: Whitespace[12,13] value=" "
    prelude[3]: Ident[13,16] value="and"
    prelude[4]: Whitespace[16,17] value=" "
    prelude[5]: SimpleBlock[17,34] value="("
      value[0]: Ident[18,27] value="max-width"
      value[1]: Colon[27,28] value=":"
      value[2]: Whitespace[28,29] value=" "
      value[3]: Dimension[29,33] name="em" value=50 integer name[31,33] value[29,31]
    prelude[6]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media print and (max-width: 50em) {
}

```

## prints {"mode":"copy"}: code

```
@media print and (max-width: 50em) { }
```
