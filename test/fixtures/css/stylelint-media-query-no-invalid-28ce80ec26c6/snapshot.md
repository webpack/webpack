## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] left-parenthesis[8,9] ident[9,14] colon[14,15] whitespace[15,16] number[16,17]integer right-parenthesis[17,18] whitespace[18,19] ident[19,22] whitespace[22,23] left-parenthesis[23,24] ident[24,33] colon[33,34] whitespace[34,35] percentage[35,38|35,37]integer right-parenthesis[38,39] right-parenthesis[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[0,43]
  rules: AtRule[0,43] name="media" name[1,6] block[41,43]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,40] value="("
      value[0]: SimpleBlock[8,18] value="("
        value[0]: Ident[9,14] value="color"
        value[1]: Colon[14,15] value=":"
        value[2]: Whitespace[15,16] value=" "
        value[3]: Number[16,17] value=2 integer value[16,17]
      value[1]: Whitespace[18,19] value=" "
      value[2]: Ident[19,22] value="and"
      value[3]: Whitespace[22,23] value=" "
      value[4]: SimpleBlock[23,39] value="("
        value[0]: Ident[24,33] value="min-width"
        value[1]: Colon[33,34] value=":"
        value[2]: Whitespace[34,35] value=" "
        value[3]: Percentage[35,38] value=50 integer value[35,37]
    prelude[2]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
@media ((color: 2) and (min-width: 50%)) {
}

```

## prints {"mode":"copy"}: code

```
@media ((color: 2) and (min-width: 50%)) {}
```
