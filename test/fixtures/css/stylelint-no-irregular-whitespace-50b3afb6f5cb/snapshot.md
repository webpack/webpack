## tokenizes: tokens

```
ident[0,6] colon[6,7] whitespace[7,8] dimension[8,12|8,9|9,12]integer whitespace[12,13] dimension[13,18|13,14|14,18]integer semicolon[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
```

## parses: errors

```
error[19,19]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
margin: 1rem 2rem ;
```
