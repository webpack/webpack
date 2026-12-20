## tokenizes: tokens

```
ident[0,4] whitespace[4,5] colon[5,6] whitespace[6,7] string[7,10|8,9] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
fill : "a"
```
