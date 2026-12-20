## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] ident[10,16] colon[16,17] number[17,18]integer end=18
```

## parses: tree

```
Stylesheet[0,18]
```

## parses: errors

```
error[18,18]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
color:red;margin:0
```
