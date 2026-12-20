## tokenizes: tokens

```
ident[0,1] error[6,6]:eof-in-comment comment[1,6|3,6|1,3]/* end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-comment error[6,6]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a/* **
```

## prints {"mode":"beautify"}: code

```
/* ***/

```
