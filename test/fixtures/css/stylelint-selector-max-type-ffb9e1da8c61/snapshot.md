## tokenizes: tokens

```
ident[0,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Ident[0,5] value="x-foo"
    prelude[1]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
x-foo {
}

```

## prints {"mode":"copy"}: code

```
x-foo {}
```
