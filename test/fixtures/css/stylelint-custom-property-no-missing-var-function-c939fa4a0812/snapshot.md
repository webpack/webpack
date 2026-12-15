## tokenizes: tokens

```
at-keyword[0,6|1,6] left-parenthesis[6,7] ident[7,12] right-parenthesis[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: AtRule[0,16] name="media" name[1,6] block[14,16]
    prelude[0]: SimpleBlock[6,13] value="("
      value: Ident[7,12] value="--foo"
    prelude[1]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
@media (--foo) {
}

```

## prints {"mode":"copy"}: code

```
@media(--foo) {}
```
