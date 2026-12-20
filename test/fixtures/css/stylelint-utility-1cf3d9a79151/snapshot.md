## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] whitespace[25,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[21,25] block[23,25]
    prelude[0]: Ident[21,22] value="a"
    prelude[1]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
/* comment */
a {
}

```

## prints {"mode":"copy"}: code

```

			/* comment */
			a {}
		
```
