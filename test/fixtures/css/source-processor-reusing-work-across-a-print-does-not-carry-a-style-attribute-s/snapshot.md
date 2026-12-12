## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] dimension[7,11|7,9|9,11]integer end=11
```

## parses: tree

```
Stylesheet[0,11]
```

## parses: errors

```
error[11,11]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
width: 16px
```
