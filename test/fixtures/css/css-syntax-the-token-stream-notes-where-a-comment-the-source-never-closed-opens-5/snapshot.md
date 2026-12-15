## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,9|4,7|2,4]/* whitespace[9,10] ident[10,11] end=11
```

## parses: tree

```
Stylesheet[0,11]
```

## parses: errors

```
error[11,11]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a /* x */ b
```

## prints {"mode":"beautify"}: code

```
/* x */

```
