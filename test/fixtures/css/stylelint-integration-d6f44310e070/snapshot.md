## tokenizes: tokens

```
comment[0,37|2,35|0,2]/* whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[37,42]
  rules: QualifiedRule[38,42] block[40,42]
    prelude[0]: Ident[38,39] value="a"
    prelude[1]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable --Description */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable --Description */
a {}
```
