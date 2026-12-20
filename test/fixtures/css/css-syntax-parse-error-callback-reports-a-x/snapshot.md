## tokenizes: tokens

```
ident[0,1] error[3,3]:eof-in-string string[1,3|2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-string error[3,3]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a"x
```
