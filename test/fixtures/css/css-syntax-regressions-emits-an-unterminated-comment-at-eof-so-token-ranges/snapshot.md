## tokenizes: tokens

```
ident[0,1] whitespace[1,2] error[17,17]:eof-in-comment comment[2,17|4,17|2,4]/* end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## parses: errors

```
error[17,17]:eof-in-comment error[17,17]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a /* unterminated
```

## prints {"mode":"beautify"}: code

```
/* unterminated*/

```
