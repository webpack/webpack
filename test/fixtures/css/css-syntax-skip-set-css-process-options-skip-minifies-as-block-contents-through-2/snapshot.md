## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] ident[10,15] colon[15,16] ident[16,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
```

## parses: errors

```
error[19,19]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
color:red
```

## prints {"mode":"copy"}: code

```
color:red;color:red
```
