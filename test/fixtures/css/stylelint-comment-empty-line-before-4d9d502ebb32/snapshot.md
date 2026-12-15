## tokenizes: tokens

```
whitespace[0,4] comment[4,18|6,16|4,6]/* end=18
```

## parses: tree

```
Stylesheet[0,18]
```

## prints {"mode":"copy"}: code

```
"\r\n\r\n/** comment */"
```

## prints {"mode":"beautify"}: code

```
/** comment */

```
