## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,12|4,10|2,4]/* whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules: QualifiedRule[0,15] block[13,15]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a /* #foo */ {
}

```

## prints {"mode":"copy"}: code

```
a /* #foo */ {}
```
