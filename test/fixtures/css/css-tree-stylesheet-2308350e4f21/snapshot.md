## tokenizes: tokens

```
ident[0,3] left-square-bracket[3,4] ident[4,8] delim[8,9] number[9,12]integer end=12
```

## parses: tree

```
Stylesheet[0,12]
```

## parses: errors

```
error[12,12]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
div[attr=123
```
