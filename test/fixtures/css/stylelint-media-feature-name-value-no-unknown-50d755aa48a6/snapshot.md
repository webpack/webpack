## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] whitespace[20,21] colon[21,22] whitespace[22,23] number[23,24]integer whitespace[24,25] delim[25,26] whitespace[26,27] number[27,28]integer right-parenthesis[28,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[30,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,29] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Colon[21,22] value=":"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Number[23,24] value=1 integer value[23,24]
      value[5]: Whitespace[24,25] value=" "
      value[6]: Delim[25,26] value="/"
      value[7]: Whitespace[26,27] value=" "
      value[8]: Number[27,28] value=1 integer value[27,28]
    prelude[2]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio: 1 / 1) {
}

```

## prints {"mode":"copy"}: code

```
@media (aspect-ratio : 1 / 1) {}
```
