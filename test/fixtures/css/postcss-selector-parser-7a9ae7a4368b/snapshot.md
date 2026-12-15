## tokenizes: tokens

```
error[18,18]:eof-in-comment comment[0,18|2,18|0,2]/* end=18
```

## parses: tree

```
Stylesheet[18,18]
```

## parses: errors

```
error[18,18]:eof-in-comment
```

## prints {"mode":"copy"}: code

```
/* oops{color:red}
```

## prints {"mode":"beautify"}: code

```
/* oops{color:red}*/

```
