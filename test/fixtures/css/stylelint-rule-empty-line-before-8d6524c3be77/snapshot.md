## tokenizes: tokens

```
comment[0,9|2,7|0,2]/* whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[9,14]
  rules: QualifiedRule[10,14] block[12,14]
    prelude[0]: Ident[10,11] value="a"
    prelude[1]: Whitespace[11,12] value=" "
```

## prints {"mode":"beautify"}: code

```
/* foo */
a {
}

```

## prints {"mode":"copy"}: code

```
/* foo */
a {}
```
