## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,8] end=8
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
.a 
    
```
