## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,12] colon[12,13] whitespace[13,14] number[14,15]integer right-parenthesis[15,16] whitespace[16,17] ident[17,19] whitespace[19,20] left-parenthesis[20,21] ident[21,25] colon[25,26] whitespace[26,27] number[27,29]integer right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[0,33]
  rules: AtRule[0,33] name="media" name[1,6] block[31,33]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value[0]: Ident[8,12] value="grid"
      value[1]: Colon[12,13] value=":"
      value[2]: Whitespace[13,14] value=" "
      value[3]: Number[14,15] value=2 integer value[14,15]
    prelude[2]: Whitespace[16,17] value=" "
    prelude[3]: Ident[17,19] value="or"
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: SimpleBlock[20,30] value="("
      value[0]: Ident[21,25] value="grid"
      value[1]: Colon[25,26] value=":"
      value[2]: Whitespace[26,27] value=" "
      value[3]: Number[27,29] value=-1 integer value[27,29]
    prelude[6]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (grid: 2) or (grid: -1) {
}

```

## prints {"mode":"copy"}: code

```
@media (grid: 2) or (grid: -1) {}
```
