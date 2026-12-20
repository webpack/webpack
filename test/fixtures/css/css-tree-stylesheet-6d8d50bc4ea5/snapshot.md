## tokenizes: tokens

```
whitespace[0,7] delim[7,8] ident[8,9] whitespace[9,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
  
   
.a 
    
```
