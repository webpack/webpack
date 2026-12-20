## tokenizes: tokens

```
whitespace[0,2] ident[2,7] whitespace[7,8] colon[8,9] whitespace[9,10] hash[10,17|11,17]# whitespace[17,18] semicolon[18,19] whitespace[19,21] ident[21,27] whitespace[27,28] colon[28,29] whitespace[29,30] dimension[30,34|30,32|32,34]integer whitespace[34,35] dimension[35,39|35,37|37,39]integer whitespace[39,40] dimension[40,44|40,42|42,44]integer whitespace[44,45] dimension[45,49|45,47|47,49]integer whitespace[49,51] end=51
```

## parses: tree

```
Stylesheet[0,51]
```

## parses: errors

```
error[51,51]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
  COLOR : #ff0000 ;  margin : 10px 10px 10px 10px  
```
