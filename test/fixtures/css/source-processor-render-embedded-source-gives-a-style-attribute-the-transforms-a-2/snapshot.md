## tokenizes: tokens

```
ident[0,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,27] colon[27,28] number[28,29]integer semicolon[29,30] ident[30,44] colon[44,45] number[45,46]integer semicolon[46,47] ident[47,59] colon[59,60] number[60,61]integer end=61
```

## parses: tree

```
Stylesheet[0,61]
```

## parses: errors

```
error[61,61]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
padding-top:0;padding-right:0;padding-bottom:0;padding-left:0
```
