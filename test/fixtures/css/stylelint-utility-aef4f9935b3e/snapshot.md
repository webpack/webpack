## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,18] comment[18,31|20,29|18,20]/* whitespace[31,32] ident[32,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] whitespace[36,39] end=39
```

## parses: tree

```
Stylesheet[0,39]
  rules: QualifiedRule[32,36] block[34,36]
    prelude[0]: Ident[32,33] value="a"
    prelude[1]: Whitespace[33,34] value=" "
```

## prints {"mode":"beautify"}: code

```
/* comment */ /* comment */
a {
}

```

## prints {"mode":"copy"}: code

```

			/* comment */ /* comment */ a {}
		
```
