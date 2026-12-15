## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] right-curly-bracket[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
  rules: QualifiedRule[0,6] block[4,6]
    prelude[0]: Ident[0,3] value="abs"
    prelude[1]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
abs {
}

```

## prints {"mode":"copy"}: code

```
abs {}
```
