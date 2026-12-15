## tokenizes: tokens

```
comment[0,36|2,34|0,2]/* whitespace[36,37] ident[37,38] whitespace[38,39] left-curly-bracket[39,40] right-curly-bracket[40,41] end=41
```

## parses: tree

```
Stylesheet[36,41]
  rules: QualifiedRule[37,41] block[39,41]
    prelude[0]: Ident[37,38] value="a"
    prelude[1]: Whitespace[38,39] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable--Description */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable--Description */
a {}
```
