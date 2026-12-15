## tokenizes: tokens

```
ident[0,12] comma[12,13] whitespace[13,14] ident[14,27] whitespace[27,28] left-curly-bracket[28,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
  rules: QualifiedRule[0,30] block[28,30]
    prelude[0]: Ident[0,12] value="animateColor"
    prelude[1]: Comma[12,13] value=","
    prelude[2]: Whitespace[13,14] value=" "
    prelude[3]: Ident[14,27] value="color-profile"
    prelude[4]: Whitespace[27,28] value=" "
```

## prints {"mode":"beautify"}: code

```
animateColor,
color-profile {
}

```

## prints {"mode":"copy"}: code

```
animateColor, color-profile {}
```
