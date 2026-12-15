## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,26] colon[26,27] whitespace[27,28] number[28,29]integer right-parenthesis[29,30] whitespace[30,31] left-curly-bracket[31,32] whitespace[32,33] right-curly-bracket[33,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
  rules: AtRule[0,34] name="media" name[1,6] block[31,34]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,30] value="("
      value[0]: Ident[19,26] value="UNKNOWN"
      value[1]: Colon[26,27] value=":"
      value[2]: Whitespace[27,28] value=" "
      value[3]: Number[28,29] value=2 integer value[28,29]
    prelude[6]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (unknown: 2) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (UNKNOWN: 2) { }
```
