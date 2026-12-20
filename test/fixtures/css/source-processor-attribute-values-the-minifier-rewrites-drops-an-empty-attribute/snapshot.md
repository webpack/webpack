## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,3] semicolon[3,4] end=4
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
a:b;
```
