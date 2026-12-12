## tokenizes: tokens

```
ident[0,2] colon[2,3] ident[3,7] semicolon[7,8] ident[8,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,24] colon[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] ident[29,33] colon[33,34] ident[34,38] colon[38,39] ident[39,43] semicolon[43,44] ident[44,49] colon[49,50] dimension[50,53|50,51|51,53]integer semicolon[53,54] ident[54,60] colon[60,61] end=61
```

## parses: tree

```
Stylesheet[0,61]
```

## parses: errors

```
error[61,61]:eof-in-qualified-rule
```

## prints {"environment":{"browsers":["samsung 4"]},"as":"block-contents","mode":"minify"}: code

```
op:auto;bottom:0;left:auop:auto;right:0
```

## prints {"mode":"copy"}: code

```
op:auto;right:0em;bottom:0em;left:auop:auto;right:0em;bottom:
```
