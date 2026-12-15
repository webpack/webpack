## tokenizes: tokens

```
whitespace[0,7] comment[7,30|9,28|7,9]/* whitespace[30,37] delim[37,38] ident[38,41] whitespace[41,42] left-curly-bracket[42,43] right-curly-bracket[43,44] whitespace[44,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules: QualifiedRule[37,44] block[42,44]
    prelude[0]: Delim[37,38] value="."
    prelude[1]: Ident[38,41] value="qux"
    prelude[2]: Whitespace[41,42] value=" "
```

## prints {"mode":"beautify"}: code

```
/* stylelint-disable */
.qux {
}

```

## prints {"mode":"copy"}: code

```

						/* stylelint-disable */
						.qux {}
					
```
