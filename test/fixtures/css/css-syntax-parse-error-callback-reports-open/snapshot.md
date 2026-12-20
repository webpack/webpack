## tokenizes: tokens

```
error[7,7]:eof-in-comment comment[0,7|2,7|0,2]/* end=7
```

## parses: tree

```
Stylesheet[7,7]
```

## parses: errors

```
error[7,7]:eof-in-comment
```

## prints {"mode":"copy"}: code

```
/* open
```

## prints {"mode":"beautify"}: code

```
/* open*/

```
