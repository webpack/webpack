## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] right-curly-bracket[10,11] semicolon[11,12] ident[12,17] colon[17,18] ident[18,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
```

## parses: errors

```
warning[10,11]:unexpected-right-curly-bracket error[22,22]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
color:blue
```

## prints {"mode":"copy"}: code

```
color:red;};color:blue
```
