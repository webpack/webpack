## tokenizes: tokens

```
comment[0,13|2,11|0,2]/* whitespace[13,14] ident[14,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] end=18
```

## parses: tree

```
Stylesheet[13,18]
  rules: QualifiedRule[14,18] block[16,18]
    prelude[0]: Ident[14,15] value="a"
    prelude[1]: Whitespace[15,16] value=" "
```

## prints {"mode":"beautify"}: code

```
/* comment */
a {
}

```

## prints {"mode":"copy"}: code

```
/* comment */ a {}
```
