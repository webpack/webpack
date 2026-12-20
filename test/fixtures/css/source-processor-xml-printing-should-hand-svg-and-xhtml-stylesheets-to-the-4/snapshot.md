## tokenizes: tokens

```
ident[0,5] whitespace[5,6] colon[6,7] whitespace[7,8] ident[8,11] end=11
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
color : red
```
