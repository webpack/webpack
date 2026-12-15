## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,28] colon[28,29] whitespace[29,30] dimension[30,35|30,33|33,35]integer right-parenthesis[35,36] comma[36,37] whitespace[37,38] ident[38,43] whitespace[43,44] ident[44,47] whitespace[47,48] left-parenthesis[48,49] ident[49,58] colon[58,59] whitespace[59,60] dimension[60,65|60,63|63,65]integer right-parenthesis[65,66] whitespace[66,67] left-curly-bracket[67,68] right-curly-bracket[68,69] end=69
```

## parses: tree

```
Stylesheet[0,69]
  rules: AtRule[0,69] name="media" name[1,6] block[67,69]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,36] value="("
      value[0]: Ident[19,28] value="min-width"
      value[1]: Colon[28,29] value=":"
      value[2]: Whitespace[29,30] value=" "
      value[3]: Dimension[30,35] name="px" value=600 integer name[33,35] value[30,33]
    prelude[6]: Comma[36,37] value=","
    prelude[7]: Whitespace[37,38] value=" "
    prelude[8]: Ident[38,43] value="print"
    prelude[9]: Whitespace[43,44] value=" "
    prelude[10]: Ident[44,47] value="and"
    prelude[11]: Whitespace[47,48] value=" "
    prelude[12]: SimpleBlock[48,66] value="("
      value[0]: Ident[49,58] value="max-width"
      value[1]: Colon[58,59] value=":"
      value[2]: Whitespace[59,60] value=" "
      value[3]: Dimension[60,65] name="px" value=800 integer name[63,65] value[60,63]
    prelude[13]: Whitespace[66,67] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (min-width: 600px), print and (max-width: 800px) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (min-width: 600px), print and (max-width: 800px) {}
```
