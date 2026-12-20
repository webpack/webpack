## tokenizes: tokens

```
comment[0,28|2,26|0,2]/* whitespace[28,29] ident[29,30] whitespace[30,31] left-curly-bracket[31,32] right-curly-bracket[32,33] end=33
```

## parses: tree

```
Stylesheet[28,33]
  rules: QualifiedRule[29,33] block[31,33]
    prelude[0]: Ident[29,30] value="a"
    prelude[1]: Whitespace[30,31] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-line */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-line */ a {}
```
