## tokenizes: tokens

```
comment[0,39|2,37|0,2]/* whitespace[39,40] ident[40,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] end=44
```

## parses: tree

```
Stylesheet[39,44]
  rules: QualifiedRule[40,44] block[42,44]
    prelude[0]: Ident[40,41] value="a"
    prelude[1]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable - - Description */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable - - Description */
a {}
```
