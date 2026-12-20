## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] whitespace[13,14] ident[14,17] whitespace[17,18] left-parenthesis[18,19] ident[19,24] right-parenthesis[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,17] value="and"
    prelude[4]: Whitespace[17,18] value=" "
    prelude[5]: SimpleBlock[18,25] value="("
      value: Ident[19,24] value="color"
    prelude[6]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen and (color) {
}

```

## prints {"mode":"copy"}: code

```
@media screen and (color) {}
```
