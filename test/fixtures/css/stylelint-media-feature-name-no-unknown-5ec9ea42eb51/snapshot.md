## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,16] colon[16,17] whitespace[17,18] number[18,19]integer right-parenthesis[19,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[21,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,20] value="("
      value[0]: Ident[8,16] value="min-grid"
      value[1]: Colon[16,17] value=":"
      value[2]: Whitespace[17,18] value=" "
      value[3]: Number[18,19] value=1 integer value[18,19]
    prelude[2]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-grid: 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-grid: 1) { }
```
