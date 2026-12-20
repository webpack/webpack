## tokenizes: tokens

```
whitespace[0,4] comment[4,17|6,15|4,6]/* whitespace[17,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
```

## prints {"mode":"copy"}: code

```

			/* comment */
		
```

## prints {"mode":"beautify"}: code

```
/* comment */

```
