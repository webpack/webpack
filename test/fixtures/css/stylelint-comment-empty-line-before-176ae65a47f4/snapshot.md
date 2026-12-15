## tokenizes: tokens

```
whitespace[0,2] comment[2,16|4,14|2,4]/* end=16
```

## parses: tree

```
Stylesheet[0,16]
```

## prints {"mode":"copy"}: code

```


/** comment */
```

## prints {"mode":"beautify"}: code

```
/** comment */

```
