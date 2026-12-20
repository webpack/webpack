## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,25] colon[25,26] whitespace[26,27] ident[27,34] right-parenthesis[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[0,38]
  rules: AtRule[0,38] name="media" name[1,6] block[36,38]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,35] value="("
      value[0]: Ident[8,25] value="video-color-gamut"
      value[1]: Colon[25,26] value=":"
      value[2]: Whitespace[26,27] value=" "
      value[3]: Ident[27,34] value="rec2020"
    prelude[2]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (video-color-gamut: rec2020) {
}

```

## prints {"mode":"copy"}: code

```
@media (video-color-gamut: rec2020) {}
```
