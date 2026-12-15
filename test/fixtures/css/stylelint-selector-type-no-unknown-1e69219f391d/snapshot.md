## tokenizes: tokens

```
ident[0,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,12] value="notyour-type"
    prelude[1]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
notyour-type {
}

```

## prints {"mode":"copy"}: code

```
notyour-type {}
```
