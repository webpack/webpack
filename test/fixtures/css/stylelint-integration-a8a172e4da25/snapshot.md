## tokenizes: tokens

```
comment[0,38|2,36|0,2]/* whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] end=43
```

## parses: tree

```
Stylesheet[38,43]
  rules: QualifiedRule[39,43] block[41,43]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable -- Description */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable -- Description */
a {}
```
