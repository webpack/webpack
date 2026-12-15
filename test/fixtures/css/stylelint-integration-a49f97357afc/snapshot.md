## tokenizes: tokens

```
comment[0,72|2,70|0,2]/* whitespace[72,73] ident[73,74] comma[74,75] whitespace[75,76] ident[76,77] whitespace[77,78] left-curly-bracket[78,79] right-curly-bracket[79,80] end=80
```

## parses: tree

```
Stylesheet[72,80]
  rules: QualifiedRule[73,80] block[78,80]
    prelude[0]: Ident[73,74] value="a"
    prelude[1]: Comma[74,75] value=","
    prelude[2]: Whitespace[75,76] value=" "
    prelude[3]: Ident[76,77] value="a"
    prelude[4]: Whitespace[77,78] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable declaration-no-important, no-duplicate-selectors */
a,
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable declaration-no-important, no-duplicate-selectors */ a, a {}
```
