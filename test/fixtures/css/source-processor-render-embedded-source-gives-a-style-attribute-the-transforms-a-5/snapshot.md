## tokenizes: tokens

```
ident[0,10] colon[10,11] ident[11,14] right-curly-bracket[14,15] semicolon[15,16] ident[16,26] colon[26,27] ident[27,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
```

## parses: errors

```
warning[14,15]:unexpected-right-curly-bracket error[31,31]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
background:red};background:blue
```
