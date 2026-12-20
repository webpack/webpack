## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,35|30,33|33,35]integer right-parenthesis[35,36] whitespace[36,37] ident[37,40] whitespace[40,41] left-parenthesis[41,42] ident[42,51] colon[51,52] whitespace[52,53] dimension[53,59|53,57|57,59]integer right-parenthesis[59,60] whitespace[60,61] left-curly-bracket[61,62] right-curly-bracket[62,63] end=63
```

## parses: tree

```
Stylesheet[0,63]
  rules: AtRule[0,63] name="media" name[1,6] block[61,63]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,36] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,35] name="px" value=768 integer name[33,35] value[30,33]
    prelude[6]: Whitespace[36,37] value="\n"
    prelude[7]: Ident[37,40] value="and"
    prelude[8]: Whitespace[40,41] value=" "
    prelude[9]: SimpleBlock[41,60] value="("
      value[0]: Ident[42,51] value="min-width"
      value[1]: Colon[51,52] value=":"
      value[2]: Whitespace[52,53] value=" "
      value[3]: Dimension[53,59] name="px" value=1000 integer name[57,59] value[53,57]
    prelude[10]: Whitespace[60,61] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 768px) and (min-width: 1000px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-width: 768px)
and (min-width: 1000px) {}
```
