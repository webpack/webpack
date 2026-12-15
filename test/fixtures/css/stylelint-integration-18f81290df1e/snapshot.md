## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* whitespace[23,24] ident[24,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[23,28]
  rules: QualifiedRule[24,28] block[26,28]
    prelude[0]: Ident[24,25] value="a"
    prelude[1]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable */
a {}
```
