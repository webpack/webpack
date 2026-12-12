## tokenizes: tokens

```
ident[0,7] colon[7,8] error[15,15]:eof-in-string string[8,15|9,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-string error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
content:'it\'s"'
```

## prints {"mode":"copy"}: code

```
content:"it's\"
```
