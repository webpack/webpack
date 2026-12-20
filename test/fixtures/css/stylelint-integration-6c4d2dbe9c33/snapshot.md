## tokenizes: tokens

```
comment[0,53|2,51|0,2]/* whitespace[53,54] ident[54,55] comma[55,56] whitespace[56,57] ident[57,58] whitespace[58,59] left-curly-bracket[59,60] right-curly-bracket[60,61] end=61
```

## parses: tree

```
Stylesheet[53,61]
  rules: QualifiedRule[54,61] block[59,61]
    prelude[0]: Ident[54,55] value="a"
    prelude[1]: Comma[55,56] value=","
    prelude[2]: Whitespace[56,57] value=" "
    prelude[3]: Ident[57,58] value="a"
    prelude[4]: Whitespace[58,59] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-line declaration-no-important */
a,
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-line declaration-no-important */
a, a {}
```
