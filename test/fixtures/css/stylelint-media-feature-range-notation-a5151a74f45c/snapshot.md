## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] whitespace[23,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,40] colon[40,41] whitespace[41,42] dimension[42,45|42,43|43,45]integer right-parenthesis[45,46] whitespace[46,49] ident[49,52] whitespace[52,53] left-parenthesis[53,54] ident[54,59] colon[59,60] whitespace[60,61] dimension[61,64|61,62|62,64]integer right-parenthesis[64,65] whitespace[65,66] left-curly-bracket[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="media" name[1,6] block[66,68]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    prelude[2]: Whitespace[23,26] value="\n  "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: SimpleBlock[30,46] value="("
      value[0]: Ident[31,40] value="max-width"
      value[1]: Colon[40,41] value=":"
      value[2]: Whitespace[41,42] value=" "
      value[3]: Dimension[42,45] name="px" value=2 integer name[43,45] value[42,43]
    prelude[6]: Whitespace[46,49] value="\n  "
    prelude[7]: Ident[49,52] value="and"
    prelude[8]: Whitespace[52,53] value=" "
    prelude[9]: SimpleBlock[53,65] value="("
      value[0]: Ident[54,59] value="width"
      value[1]: Colon[59,60] value=":"
      value[2]: Whitespace[60,61] value=" "
      value[3]: Dimension[61,64] name="px" value=3 integer name[62,64] value[61,62]
    prelude[10]: Whitespace[65,66] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 1px) and (max-width: 2px) and (width: 3px) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 1px)
  and (max-width: 2px)
  and (width: 3px) {}
```
