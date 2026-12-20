## tokenizes: tokens

```
comment[0,48|2,46|0,2]/* whitespace[48,49] ident[49,50] comma[50,51] whitespace[51,52] ident[52,53] whitespace[53,54] left-curly-bracket[54,55] right-curly-bracket[55,56] end=56
```

## parses: tree

```
Stylesheet[48,56]
  rules: QualifiedRule[49,56] block[54,56]
    prelude[0]: Ident[49,50] value="a"
    prelude[1]: Comma[50,51] value=","
    prelude[2]: Whitespace[51,52] value=" "
    prelude[3]: Ident[52,53] value="a"
    prelude[4]: Whitespace[53,54] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable declaration-no-important */
a,
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable declaration-no-important */ a, a {}
```
