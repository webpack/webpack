## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,18] comment[18,31|20,29|18,20]/* whitespace[31,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
```

## prints {"mode":"copy"}: code

```

			/* comment */ /* comment */
		
```

## prints {"mode":"beautify"}: code

```
/* comment */ /* comment */

```
