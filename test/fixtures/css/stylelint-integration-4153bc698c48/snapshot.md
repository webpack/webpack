## tokenizes: tokens

```
comment[0,33|2,31|0,2]/* whitespace[33,34] ident[34,35] whitespace[35,36] left-curly-bracket[36,37] right-curly-bracket[37,38] end=38
```

## parses: tree

```
Stylesheet[33,38]
  rules: QualifiedRule[34,38] block[36,38]
    prelude[0]: Ident[34,35] value="a"
    prelude[1]: Whitespace[35,36] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line */
a {}
```
