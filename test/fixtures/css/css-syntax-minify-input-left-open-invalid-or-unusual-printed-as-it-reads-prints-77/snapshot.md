## tokenizes: tokens

```
ident[0,2] colon[2,3] ident[3,7] semicolon[7,8] ident[8,13] colon[13,14] dimension[14,17|14,15|15,17]integer semicolon[17,18] ident[18,24] colon[24,25] dimension[25,28|25,26|26,28]integer semicolon[28,29] ident[29,33] colon[33,34] ident[34,38] right-curly-bracket[38,39] ident[39,41] colon[41,42] ident[42,46] semicolon[46,47] ident[47,52] colon[52,53] dimension[53,56|53,54|54,56]integer semicolon[56,57] ident[57,63] colon[63,64] dimension[64,67|64,65|65,67]integer semicolon[67,68] ident[68,72] colon[72,73] ident[73,77] right-curly-bracket[77,78] end=78
```

## parses: tree

```
Stylesheet[0,78]
```

## parses: errors

```
warning[38,39]:unexpected-right-curly-bracket warning[77,78]:unexpected-right-curly-bracket error[78,78]:eof-in-qualified-rule
```

## prints {"environment":{"browsers":["safari 17"]},"as":"block-contents","mode":"minify"}: code

```
op:auto;left:auto}op:auto;right:0;bottom:0;left:auto}
```

## prints {"mode":"copy"}: code

```
op:auto;right:0em;bottom:0em;left:auto}op:auto;right:0em;bottom:0em;left:auto}
```
