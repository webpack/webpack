## tokenizes: tokens

```
comment[0,23|2,21|0,2]/* whitespace[23,27] ident[27,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] whitespace[31,35] comment[35,57|37,55|35,37]/* end=57
```

## parses: tree

```
Stylesheet[23,57]
  rules: QualifiedRule[27,31] block[29,31]
    prelude[0]: Ident[27,28] value="a"
    prelude[1]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
a {
}
/* stylelint-enable */

```

## prints {"mode":"copy"}: code

```
/* stylelint-disable */
			a {}
			/* stylelint-enable */
```
