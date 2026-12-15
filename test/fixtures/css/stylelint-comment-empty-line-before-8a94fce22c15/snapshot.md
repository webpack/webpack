## tokenizes: tokens

```
comment[0,14|2,12|0,2]/* whitespace[14,15] comment[15,29|17,27|15,17]/* end=29
```

## parses: tree

```
Stylesheet[14,29]
```

## prints {"mode":"copy"}: code

```
/** comment */
/** comment */
```

## prints {"mode":"beautify"}: code

```
/** comment */
/** comment */

```
