## tokenizes: tokens

```
ident[0,6] colon[6,7] whitespace[7,8] dimension[8,17|8,9|9,17]integer semicolon[17,18] end=18
```

## parses: tree

```
Stylesheet[0,18]
```

## parses: errors

```
error[18,18]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
margin: 1rem 2rem;
```
