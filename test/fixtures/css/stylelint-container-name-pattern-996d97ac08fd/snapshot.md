## tokenizes: tokens

```
whitespace[0,1] at-keyword[1,11|2,11] whitespace[11,12] ident[12,19] whitespace[19,22] left-curly-bracket[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[1,24] name="CONTAINER" name[2,11] block[22,24]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Ident[12,19] value="foo-bar"
    prelude[2]: Whitespace[19,22] value="   "
```

## prints {"mode":"beautify"}: code

```
@container foo-bar {
}

```

## prints {"mode":"copy"}: code

```
 @CONTAINER foo-bar   {}
```
