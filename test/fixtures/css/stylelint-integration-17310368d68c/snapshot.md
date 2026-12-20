## tokenizes: tokens

```
comment[0,77|2,75|0,2]/* whitespace[77,78] ident[78,79] comma[79,80] whitespace[80,81] ident[81,82] whitespace[82,83] left-curly-bracket[83,84] right-curly-bracket[84,85] end=85
```

## parses: tree

```
Stylesheet[77,85]
  rules: QualifiedRule[78,85] block[83,85]
    prelude[0]: Ident[78,79] value="a"
    prelude[1]: Comma[79,80] value=","
    prelude[2]: Whitespace[80,81] value=" "
    prelude[3]: Ident[81,82] value="a"
    prelude[4]: Whitespace[82,83] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-line declaration-no-important, no-duplicate-selectors */
a,
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-line declaration-no-important, no-duplicate-selectors */ a, a {}
```
