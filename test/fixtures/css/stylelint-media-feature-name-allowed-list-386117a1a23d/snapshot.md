## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,23] right-parenthesis[23,24] whitespace[24,25] left-curly-bracket[25,26] whitespace[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[25,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,24] value="("
      value: Ident[8,23] value="--wide-viewport"
    prelude[2]: Whitespace[24,25] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (--wide-viewport) {
}

```

## prints {"mode":"copy"}: code

```
@media (--wide-viewport) { }
```
