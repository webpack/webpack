## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,25] right-parenthesis[25,26] whitespace[26,27] left-curly-bracket[27,28] whitespace[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: AtRule[0,30] name="media" name[1,6] block[27,30]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,26] value="("
      value: Ident[8,25] value="--viewport-medium"
    prelude[2]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (--viewport-medium) {
}

```

## prints {"mode":"copy"}: code

```
@media (--viewport-medium) { }
```
