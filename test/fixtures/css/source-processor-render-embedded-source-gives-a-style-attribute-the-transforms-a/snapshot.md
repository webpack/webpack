## tokenizes: tokens

```
ident[0,10] colon[10,11] dimension[11,14|11,12|12,14]integer semicolon[14,15] ident[15,27] colon[27,28] dimension[28,31|28,29|29,31]integer semicolon[31,32] ident[32,45] colon[45,46] dimension[46,49|46,47|47,49]integer semicolon[49,50] ident[50,61] colon[61,62] dimension[62,65|62,63|63,65]integer end=65
```

## parses: tree

```
Stylesheet[0,65]
```

## parses: errors

```
error[65,65]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
margin-top:1px;margin-right:1px;margin-bottom:1px;margin-left:1px
```
