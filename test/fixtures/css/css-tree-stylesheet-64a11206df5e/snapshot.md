## tokenizes: tokens

```
ident[0,3] whitespace[3,4] left-curly-bracket[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
  rules: QualifiedRule[0,5] block[4,5]
    prelude[0]: Ident[0,3] value="foo"
    prelude[1]: Whitespace[3,4] value=" "
```

## prints {"mode":"beautify"}: code

```
foo {
}

```

## prints {"mode":"copy"}: code

```
foo {
```
