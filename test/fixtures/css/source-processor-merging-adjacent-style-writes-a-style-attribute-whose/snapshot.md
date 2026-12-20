## tokenizes: tokens

```
whitespace[0,1] semicolon[1,2] whitespace[2,3] end=3
```

## parses: tree

```
Stylesheet[0,3]
```

## parses: errors

```
error[3,3]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
 ; 
```
