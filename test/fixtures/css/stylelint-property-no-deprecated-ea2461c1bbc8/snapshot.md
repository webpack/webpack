## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] ident[9,20] semicolon[20,21] whitespace[21,22] ident[22,40] colon[40,41] whitespace[41,42] ident[42,50] semicolon[50,51] whitespace[51,52] ident[52,70] colon[70,71] whitespace[71,72] number[72,73]integer semicolon[73,74] end=74
```

## parses: tree

```
Stylesheet[0,74]
```

## parses: errors

```
error[74,74]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
display: -webkit-box;
-webkit-box-orient: vertical;
-webkit-line-clamp: 2;
```
