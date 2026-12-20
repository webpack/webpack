## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,24|19,22|22,24]integer right-parenthesis[24,25] whitespace[25,26] ident[26,29] whitespace[29,30] left-parenthesis[30,31] ident[31,42] colon[42,43] whitespace[43,44] ident[44,53] right-parenthesis[53,54] whitespace[54,55] left-curly-bracket[55,56] whitespace[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[0,58]
  rules: AtRule[0,58] name="media" name[1,6] block[55,58]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,25] value="("
      value[0]: Ident[8,17] value="MIN-WIDTH"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,24] name="px" value=700 integer name[22,24] value[19,22]
    prelude[2]: Whitespace[25,26] value=" "
    prelude[3]: Ident[26,29] value="and"
    prelude[4]: Whitespace[29,30] value=" "
    prelude[5]: SimpleBlock[30,54] value="("
      value[0]: Ident[31,42] value="ORIENTATION"
      value[1]: Colon[42,43] value=":"
      value[2]: Whitespace[43,44] value=" "
      value[3]: Ident[44,53] value="landscape"
    prelude[6]: Whitespace[54,55] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 700px) and (orientation: landscape) {
}

```

## prints {"mode":"copy"}: code

```
@media (MIN-WIDTH: 700px) and (ORIENTATION: landscape) { }
```
