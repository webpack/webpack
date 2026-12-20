## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] comment[4,13|6,11|4,6]/* whitespace[13,14] comment[14,23|16,21|14,16]/* whitespace[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules: QualifiedRule[0,25] block[2,25]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
  /* foo */
  /* bar */
}

```

## prints {"mode":"copy"}: code

```
a {
/* foo */
/* bar */
}
```
