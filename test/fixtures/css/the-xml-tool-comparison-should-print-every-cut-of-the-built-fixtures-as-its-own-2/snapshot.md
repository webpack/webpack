## tokenizes: tokens

```
ident[0,17] colon[17,18] ident[18,21] whitespace[21,22] number[22,23]integer whitespace[23,24] number[24,25]integer whitespace[25,26] number[26,29]integer whitespace[29,30] number[30,33]integer end=33
```

## parses: tree

```
Stylesheet[0,33]
```

## parses: errors

```
error[33,33]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
enable-background:new 0 0 200 120
```
