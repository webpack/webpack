## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,22|19,20|20,22]integer right-parenthesis[22,23] whitespace[23,25] ident[25,28] whitespace[28,29] left-parenthesis[29,30] ident[30,39] colon[39,40] whitespace[40,41] dimension[41,44|41,42|42,44]integer right-parenthesis[44,45] whitespace[45,47] ident[47,50] whitespace[50,51] left-parenthesis[51,52] ident[52,57] colon[57,58] whitespace[58,59] dimension[59,62|59,60|60,62]integer right-parenthesis[62,63] whitespace[63,64] left-curly-bracket[64,65] right-curly-bracket[65,66] end=66
```

## parses: tree

```
Stylesheet[0,66]
  rules: AtRule[0,66] name="media" name[1,6] block[64,66]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,23] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,22] name="px" value=1 integer name[20,22] value[19,20]
    prelude[2]: Whitespace[23,25] value="\n\t"
    prelude[3]: Ident[25,28] value="and"
    prelude[4]: Whitespace[28,29] value=" "
    prelude[5]: SimpleBlock[29,45] value="("
      value[0]: Ident[30,39] value="max-width"
      value[1]: Colon[39,40] value=":"
      value[2]: Whitespace[40,41] value=" "
      value[3]: Dimension[41,44] name="px" value=2 integer name[42,44] value[41,42]
    prelude[6]: Whitespace[45,47] value="\n\t"
    prelude[7]: Ident[47,50] value="and"
    prelude[8]: Whitespace[50,51] value=" "
    prelude[9]: SimpleBlock[51,63] value="("
      value[0]: Ident[52,57] value="width"
      value[1]: Colon[57,58] value=":"
      value[2]: Whitespace[58,59] value=" "
      value[3]: Dimension[59,62] name="px" value=3 integer name[60,62] value[59,60]
    prelude[10]: Whitespace[63,64] value=" "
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
