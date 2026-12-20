## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] semicolon[10,11] end=11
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
color: red;
```
