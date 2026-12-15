## tokenizes: tokens

```
ident[0,5] whitespace[5,6] ident[6,9] whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,5] value="x-foo"
    prelude[1]: Whitespace[5,6] value=" "
    prelude[2]: Ident[6,9] value="div"
    prelude[3]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
x-foo div {
}

```

## prints {"mode":"copy"}: code

```
x-foo div {}
```
