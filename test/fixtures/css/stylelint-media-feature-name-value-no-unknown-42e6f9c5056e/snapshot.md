## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] colon[17,18] whitespace[18,19] number[19,21]integer right-parenthesis[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: AtRule[0,25] name="media" name[1,6] block[23,25]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,22] value="("
      value[0]: Ident[8,17] value="max-color"
      value[1]: Colon[17,18] value=":"
      value[2]: Whitespace[18,19] value=" "
      value[3]: Number[19,21] value=16 integer value[19,21]
    prelude[2]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (max-color: 16) {
}

```

## prints {"mode":"copy"}: code

```
@media (max-color: 16) {}
```
