## tokenizes: tokens

```
ident[0,1] whitespace[1,2] comment[2,6|4,4|2,4]/* end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a /**/
```

## prints {"mode":"beautify"}: code

```
/**/

```
