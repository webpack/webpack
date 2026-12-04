## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,12|9,11] end=12
```

## parses: tree

```
Stylesheet[0,12]
```

## parses: errors

```
error[12,12]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
content:'\''
```
