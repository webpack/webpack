## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,11|9,10] end=11
```

## parses: tree

```
Stylesheet[0,11]
```

## parses: errors

```
error[11,11]:eof-in-qualified-rule
```

## prints {"mode":"minify","as":"block-contents"}: code

```
content:"a"
```

## prints {"mode":"copy"}: code

```
content:'a'
```
