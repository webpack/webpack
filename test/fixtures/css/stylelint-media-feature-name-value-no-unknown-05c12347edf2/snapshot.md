## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,19] colon[19,20] whitespace[20,21] ident[21,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
  rules: AtRule[0,27] name="media" name[1,6] block[25,27]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value[0]: Ident[8,19] value="color-gamut"
      value[1]: Colon[19,20] value=":"
      value[2]: Whitespace[20,21] value=" "
      value[3]: Ident[21,23] value="p3"
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (color-gamut: p3) {
}

```

## prints {"mode":"copy"}: code

```
@media (color-gamut: p3) {}
```
