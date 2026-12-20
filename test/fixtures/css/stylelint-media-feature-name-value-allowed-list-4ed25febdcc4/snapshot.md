## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] left-parenthesis[7,8] ident[8,14] right-parenthesis[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
  rules: AtRule[0,18] name="media" name[1,6] block[16,18]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: SimpleBlock[7,15] value="("
      value: Ident[8,14] value="update"
    prelude[2]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (update) {
}

```

## prints {"mode":"copy"}: code

```
@media (update) {}
```
