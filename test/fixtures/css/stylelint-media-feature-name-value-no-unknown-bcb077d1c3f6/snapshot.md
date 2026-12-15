## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,20] whitespace[20,21] colon[21,22] whitespace[22,23] number[23,26]number right-parenthesis[26,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[28,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,27] value="("
      value[0]: Ident[8,20] value="aspect-ratio"
      value[1]: Whitespace[20,21] value=" "
      value[2]: Colon[21,22] value=":"
      value[3]: Whitespace[22,23] value=" "
      value[4]: Number[23,26] value=1.2 value[23,26]
    prelude[2]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (aspect-ratio: 1.2) {
}

```

## prints {"mode":"copy"}: code

```
@media (aspect-ratio : 1.2) {}
```
