## tokenizes: tokens

```
comment[0,34|2,32|0,2]/* end=34
```

## parses: tree

```
Stylesheet[34,34]
```

## prints {"mode":"copy"}: code

```
/* foo--
multi-line


\r
\r


\r
	
*/
```

## prints {"mode":"beautify"}: code

```
/* foo--
multi-line


\r
\r


\r
	
*/

```
