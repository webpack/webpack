## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] dimension[19,23|19,21|21,23]integer right-parenthesis[23,24] whitespace[24,27] ident[27,30] whitespace[30,31] left-parenthesis[31,32] ident[32,41] colon[41,42] whitespace[42,43] dimension[43,48|43,45|45,48]integer right-parenthesis[48,49] whitespace[49,50] left-curly-bracket[50,51] right-curly-bracket[51,52] end=52
```

## parses: tree

```
Stylesheet[0,52]
  rules: AtRule[0,52] name="media" name[1,6] block[50,52]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,17] value="min-width"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Dimension[19,23] name="px" value=10 integer name[21,23] value[19,21]
    prelude[2]: Whitespace[24,27] value="\n  "
    prelude[3]: Ident[27,30] value="and"
    prelude[4]: Whitespace[30,31] value=" "
    prelude[5]: SimpleBlock[31,49] value="("
      value[0]: Ident[32,41] value="max-width"
      value[1]: Colon[41,42] value=":"
      value[2]: Whitespace[42,43] value=" "
      value[3]: Dimension[43,48] name="PIX" value=20 integer name[45,48] value[43,45]
    prelude[6]: Whitespace[49,50] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width: 10px) and (max-width: 20PIX) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width: 10px)
  and (max-width: 20PIX) {}
```
