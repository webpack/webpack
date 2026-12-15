## tokenizes: tokens

```
ident[0,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,13] value="my-other-type"
    prelude[1]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
my-other-type {
}

```

## prints {"mode":"copy"}: code

```
my-other-type {}
```
