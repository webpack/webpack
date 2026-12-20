## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,38] colon[38,39] whitespace[39,40] ident[40,49] right-parenthesis[49,50] whitespace[50,51] left-curly-bracket[51,52] whitespace[52,53] right-curly-bracket[53,54] end=54
```

## parses: tree

```
Stylesheet[0,54]
  rules: AtRule[0,54] name="media" name[1,6] block[51,54]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: SimpleBlock[30,50] value="("
      value[0]: Ident[31,38] value="unknown"
      value[1]: Colon[38,39] value=":"
      value[2]: Whitespace[39,40] value=" "
      value[3]: Ident[40,49] value="landscape"
    prelude[6]: Whitespace[50,51] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px) and (unknown: landscape) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px) and (unknown: landscape) { }
```
