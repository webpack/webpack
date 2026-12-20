## tokenizes: tokens

```
ident[0,1] whitespace[1,2] error[6,6]:eof-in-comment comment[2,6|4,6|2,4]/* end=6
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
a /* x
```

## prints {"mode":"beautify"}: code

```
/* x*/

```
