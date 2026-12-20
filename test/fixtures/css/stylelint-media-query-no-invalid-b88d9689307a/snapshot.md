## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,17] right-parenthesis[17,18] whitespace[18,19] left-curly-bracket[19,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
  rules: AtRule[0,21] name="media" name[1,6] block[19,21]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,18] value="("
      value: Ident[8,17] value="min-width"
    prelude[2]: Whitespace[18,19] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (min-width) {
}

```

## prints {"mode":"copy"}: code

```
@media (min-width) {}
```
