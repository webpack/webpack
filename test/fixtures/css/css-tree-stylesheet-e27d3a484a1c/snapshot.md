## tokenizes: tokens

```
ident[0,3] colon[3,4] function[4,8|4,7] ident[8,9] comma[9,10] end=10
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
div:not(a,
```
