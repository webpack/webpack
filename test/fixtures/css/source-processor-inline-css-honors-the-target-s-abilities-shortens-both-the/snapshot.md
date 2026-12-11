## tokenizes: tokens

```
ident[0,5] colon[5,6] function[6,11|6,10] number[11,14]integer comma[14,15] number[15,16]integer comma[16,17] number[17,18]integer comma[18,19] number[19,21]number right-parenthesis[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
```

## parses: errors

```
error[22,22]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
color:rgba(255,0,0,.5)
```
