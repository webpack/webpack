## tokenizes: tokens

```
ident[0,1] error[4,4]:eof-in-comment comment[1,4|3,4|1,3]/* end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-comment error[4,4]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a/*/
```

## prints {"mode":"beautify"}: code

```
/*/*/

```
