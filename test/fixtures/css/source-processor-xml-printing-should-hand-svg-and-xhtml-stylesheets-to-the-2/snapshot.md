## tokenizes: tokens

```
ident[0,4] colon[4,5] whitespace[5,6] hash[6,13|7,13]# whitespace[13,14] semicolon[14,15] whitespace[15,17] ident[17,23] whitespace[23,24] colon[24,25] whitespace[25,26] ident[26,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
```

## parses: errors

```
error[30,30]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
fill: #ff0000 ;  stroke : none
```
