## tokenizes: tokens

```
comment[0,38|2,36|0,2]/* whitespace[38,39] ident[39,40] whitespace[40,41] left-curly-bracket[41,42] right-curly-bracket[42,43] whitespace[43,44] end=44
```

## parses: tree

```
Stylesheet[38,44]
  rules: QualifiedRule[39,43] block[41,43]
    prelude[0]: Ident[39,40] value="a"
    prelude[1]: Whitespace[40,41] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable block-no-empty */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable block-no-empty */
a {}

```
