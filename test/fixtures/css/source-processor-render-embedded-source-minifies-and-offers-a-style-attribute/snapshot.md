## tokenizes: tokens

```
ident[0,7] colon[7,8] whitespace[8,9] string[9,12|10,11] whitespace[12,13] semicolon[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] colon[21,22] whitespace[22,23] ident[23,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
```

## parses: errors

```
error[26,26]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
content: "x" ; color : red
```
