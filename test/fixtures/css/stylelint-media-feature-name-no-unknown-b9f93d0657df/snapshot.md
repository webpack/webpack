## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,12] colon[12,13] whitespace[13,14] number[14,15]integer right-parenthesis[15,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="media" name[1,6] block[17,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,16] value="("
      value[0]: Ident[8,12] value="grid"
      value[1]: Colon[12,13] value=":"
      value[2]: Whitespace[13,14] value=" "
      value[3]: Number[14,15] value=1 integer value[14,15]
    prelude[2]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (grid: 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (grid: 1) {}
```
