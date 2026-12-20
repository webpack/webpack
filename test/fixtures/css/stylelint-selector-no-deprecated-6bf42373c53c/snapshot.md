## tokenizes: tokens

```
ident[0,3] whitespace[3,4] ident[4,16] whitespace[16,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: QualifiedRule[0,19] block[17,19]
    prelude[0]: Ident[0,3] value="svg"
    prelude[1]: Whitespace[3,4] value=" "
    prelude[2]: Ident[4,16] value="animateColor"
    prelude[3]: Whitespace[16,17] value=" "
```

## prints {"mode":"beautify"}: code

```
svg animateColor {
}

```

## prints {"mode":"copy"}: code

```
svg animateColor {}
```
