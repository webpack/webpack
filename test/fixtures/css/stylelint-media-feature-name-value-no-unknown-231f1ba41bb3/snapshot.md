## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] colon[20,21] whitespace[21,22] number[22,24]integer delim[24,25] number[25,26]integer right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[28,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Colon[20,21] value=":"
      value[2]: Whitespace[21,22] value=" "
      value[3]: Number[22,24] value=16 integer value[22,24]
      value[4]: Delim[24,25] value="/"
      value[5]: Number[25,26] value=9 integer value[25,26]
    prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio: 16/9) {
}

```

## prints {"mode":"copy"}: code

```
@media (aspect-ratio: 16/9) {}
```
