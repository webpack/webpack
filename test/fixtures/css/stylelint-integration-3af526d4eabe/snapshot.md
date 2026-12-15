## tokenizes: tokens

```
comment[0,33|2,31|0,2]/* whitespace[33,34] ident[34,35] left-curly-bracket[35,36] right-curly-bracket[36,37] whitespace[37,38] ident[38,39] whitespace[39,40] left-curly-bracket[40,41] right-curly-bracket[41,42] end=42
```

## parses: tree

```
Stylesheet[33,42]
  rules[0]: QualifiedRule[34,37] block[35,37]
    prelude: Ident[34,35] value="a"
  rules[1]: QualifiedRule[38,42] block[40,42]
    prelude[0]: Ident[38,39] value="b"
    prelude[1]: Whitespace[39,40] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-next-line */
a {
}
b {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-next-line */
a{}
b {}
```
