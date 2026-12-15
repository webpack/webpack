## tokenizes: tokens

```
comment[0,35|2,33|0,2]/* whitespace[35,36] ident[36,37] whitespace[37,38] left-curly-bracket[38,39] right-curly-bracket[39,40] whitespace[40,41] end=41
```

## parses: tree

```
Stylesheet[35,41]
  rules: QualifiedRule[36,40] block[38,40]
    prelude[0]: Ident[36,37] value="a"
    prelude[1]: Whitespace[37,38] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable color-named */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable color-named */
a {}

```
