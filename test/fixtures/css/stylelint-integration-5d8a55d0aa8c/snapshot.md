## tokenizes: tokens

```
comment[0,33|2,31|0,2]/* whitespace[33,34] ident[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] end=37
```

## parses: tree

```
Stylesheet[33,37]
  rules: QualifiedRule[34,37] block[35,37]
    prelude: Ident[34,35] value="a"
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line */ a{}
```
