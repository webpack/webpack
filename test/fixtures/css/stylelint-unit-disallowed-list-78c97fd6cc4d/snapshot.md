## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] comma[25,26] whitespace[26,27] ident[27,35] whitespace[35,36] ident[36,39] whitespace[39,40] left-parenthesis[40,41] ident[41,52] colon[52,53] whitespace[53,54] ident[54,63] right-parenthesis[63,64] whitespace[64,65] left-curly-bracket[65,66] whitespace[66,67] right-curly-bracket[67,68] end=68
```

## parses: tree

```
Stylesheet[0,68]
  rules: AtRule[0,68] name="media" name[1,6] block[65,68]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Comma[25,26] value=","
    prelude[3]: Whitespace[26,27] value=" "
    prelude[4]: Ident[27,35] value="handheld"
    prelude[5]: Whitespace[35,36] value=" "
    prelude[6]: Ident[36,39] value="and"
    prelude[7]: Whitespace[39,40] value=" "
    prelude[8]: SimpleBlock[40,64] value="("
      value[0]: Ident[41,52] value="orientation"
      value[1]: Colon[52,53] value=":"
      value[2]: Whitespace[53,54] value=" "
      value[3]: Ident[54,63] value="landscape"
    prelude[9]: Whitespace[64,65] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px), handheld and (orientation: landscape) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 700px), handheld and (orientation: landscape) { }
```
