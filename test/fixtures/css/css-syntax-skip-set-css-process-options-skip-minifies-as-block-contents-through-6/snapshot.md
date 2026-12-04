## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] right-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
```

## parses: errors

```
warning[9,10]:unexpected-right-curly-bracket error[20,20]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
color:red}color:blue
```
