## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] delim[6,7] ident[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
```

## parses: errors

```
error[8,8]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
.a .b .c
```
