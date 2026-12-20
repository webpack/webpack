## tokenizes: tokens

```
ident[0,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
  rules: QualifiedRule[0,10] block[8,10]
    prelude[0]: Ident[0,7] value="my-type"
    prelude[1]: Whitespace[7,8] value=" "
```

## prints {"mode":"beautify"}: code

```
my-type {
}

```

## prints {"mode":"copy"}: code

```
my-type {}
```
