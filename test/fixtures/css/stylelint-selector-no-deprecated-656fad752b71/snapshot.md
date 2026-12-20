## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,17] whitespace[17,18] left-curly-bracket[18,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
  rules: QualifiedRule[0,20] block[18,20]
    prelude[0]: Ident[0,3] value="svg"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,17] value="color-profile"
    prelude[3]: Whitespace[17,18] value=" "
```

## prints {"mode":"beautify"}: code

```
svg color-profile {
}

```

## prints {"mode":"copy"}: code

```
svg color-profile {}
```
