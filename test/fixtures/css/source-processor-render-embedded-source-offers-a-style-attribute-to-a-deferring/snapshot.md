## tokenizes: tokens

```
whitespace[0,2] ident[2,7] whitespace[7,8] colon[8,9] whitespace[9,10] hash[10,17|11,17]# whitespace[17,18] semicolon[18,19] whitespace[19,20] ident[20,26] whitespace[26,27] colon[27,28] whitespace[28,29] dimension[29,32|29,30|30,32]integer whitespace[32,34] end=34
```

## parses: tree

```
Stylesheet[0,34]
```

## parses: errors

```
error[34,34]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
  color : #ff0000 ; margin : 0px  
```
