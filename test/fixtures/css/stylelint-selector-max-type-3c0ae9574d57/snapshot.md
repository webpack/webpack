## tokenizes: tokens

```
ident[0,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
  rules: QualifiedRule[0,14] block[12,14]
    prelude[0]: Ident[0,11] value="not-my-type"
    prelude[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
not-my-type {
}

```

## prints {"mode":"copy"}: code

```
not-my-type {}
```
