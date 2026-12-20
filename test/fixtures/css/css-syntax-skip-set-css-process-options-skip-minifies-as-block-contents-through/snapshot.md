## tokenizes: tokens

```
ident[0,3] colon[3,4] number[4,5]integer semicolon[5,6] ident[6,11] colon[11,12] number[12,13]integer semicolon[13,14] ident[14,20] colon[20,21] number[21,22]integer semicolon[22,23] ident[23,27] colon[27,28] number[28,29]integer end=29
```

## parses: tree

```
Stylesheet[0,29]
```

## parses: errors

```
error[29,29]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
inset:0
```

## prints {"mode":"copy"}: code

```
top:0;right:0;bottom:0;left:0
```
