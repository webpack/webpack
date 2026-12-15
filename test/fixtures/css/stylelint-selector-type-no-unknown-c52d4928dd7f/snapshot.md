## tokenizes: tokens

```
ident[0,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: QualifiedRule[0,8] block[6,8]
    prelude[0]: Ident[0,5] value="X-foo"
    prelude[1]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
X-foo {
}

```

## prints {"mode":"copy"}: code

```
X-foo {}
```
