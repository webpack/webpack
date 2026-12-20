## tokenizes: tokens

```
error[4,4]:eof-in-comment comment[0,4|2,4|0,2]/* end=4
```

## parses: tree

```
Stylesheet[4,4]
```

## parses: errors

```
error[4,4]:eof-in-comment
```

## prints {"mode":"copy"}: code

```
/* x
```

## prints {"mode":"beautify"}: code

```
/* x*/

```
