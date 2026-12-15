## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,9|4,7|2,4]/* whitespace[9,10] left-curly-bracket[10,11] right-curly-bracket[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
  rules: QualifiedRule[0,12] block[10,12]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Whitespace[9,10] value=" "
```

## prints {"mode":"beautify"}: code

```
a /* & */ {
}

```

## prints {"mode":"copy"}: code

```
a /* & */ {}
```
