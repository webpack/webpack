## tokenizes: tokens

```
ident[0,6] colon[6,7] whitespace[7,8] number[8,9]integer end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
margin: 0
```
