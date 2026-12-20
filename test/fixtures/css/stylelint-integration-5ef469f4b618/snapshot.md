## tokenizes: tokens

```
comment[0,48|2,46|0,2]/* whitespace[48,49] ident[49,50] whitespace[50,51] left-curly-bracket[51,52] right-curly-bracket[52,53] end=53
```

## parses: tree

```
Stylesheet[48,53]
  rules: QualifiedRule[49,53] block[51,53]
    prelude[0]: Ident[49,50] value="a"
    prelude[1]: Whitespace[50,51] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable declaration-no-important */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable declaration-no-important */
a {}
```
