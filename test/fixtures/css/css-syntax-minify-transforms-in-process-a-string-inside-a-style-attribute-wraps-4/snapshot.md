## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,15|9,14] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
content:'\61\''
```
