## tokenizes: tokens

```
comment[0,53|2,51|0,2]/* whitespace[53,54] ident[54,55] whitespace[55,56] left-curly-bracket[56,57] right-curly-bracket[57,58] end=58
```

## parses: tree

```
Stylesheet[53,58]
  rules: QualifiedRule[54,58] block[56,58]
    prelude[0]: Ident[54,55] value="a"
    prelude[1]: Whitespace[55,56] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable-line declaration-no-important */
a {
}

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable-line declaration-no-important */
a {}
```
