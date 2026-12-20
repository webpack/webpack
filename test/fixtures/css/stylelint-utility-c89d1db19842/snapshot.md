## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] left-curly-bracket[6,7] right-curly-bracket[7,8] whitespace[8,12] comment[12,25|14,23|12,14]/* whitespace[25,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: QualifiedRule[4,8] block[6,8]
    prelude[0]: Ident[4,5] value="a"
    prelude[1]: Whitespace[5,6] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
/* comment */

```

## prints {"mode":"copy"}: code

```

			a {}
			/* comment */
		
```
