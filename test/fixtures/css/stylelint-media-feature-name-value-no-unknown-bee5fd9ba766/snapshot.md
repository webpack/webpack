## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,23] colon[23,24] whitespace[24,25] ident[25,33] right-parenthesis[33,34] whitespace[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[0,37]
  rules: AtRule[0,37] name="media" name[1,6] block[35,37]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,34] value="("
      value[0]: Ident[8,23] value="inverted-colors"
      value[1]: Colon[23,24] value=":"
      value[2]: Whitespace[24,25] value=" "
      value[3]: Ident[25,33] value="inverted"
    prelude[2]: Whitespace[34,35] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (inverted-colors: inverted) {
}

```

## prints {"mode":"copy"}: code

```
@media (inverted-colors: inverted) {}
```
