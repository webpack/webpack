## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,14|9,13] end=14
```

## parses: tree

```
Stylesheet[0,14]
```

## parses: errors

```
error[14,14]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
content:'it\'s'
```

## prints {"mode":"copy"}: code

```
content:"it's"
```
