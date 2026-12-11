## tokenizes: tokens

```
ident[0,1] comma[1,2] whitespace[2,3] ident[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a, b
```
