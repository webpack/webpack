## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] right-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
```

## parses: errors

```
warning[10,11]:unexpected-right-curly-bracket error[21,21]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
color:red
```

## prints {"mode":"copy"}: code

```
color:red;}color:blue
```
