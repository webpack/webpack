## tokenizes: tokens

```
comment[0,43|2,41|0,2]/* whitespace[43,44] ident[44,45] whitespace[45,46] left-curly-bracket[46,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[43,48]
  rules: QualifiedRule[44,48] block[46,48]
    prelude[0]: Ident[44,45] value="a"
    prelude[1]: Whitespace[45,46] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-line -- Description */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-line -- Description */ a {}
```
