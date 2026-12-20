## tokenizes: tokens

```
ident[0,5] colon[5,6] ident[6,9] semicolon[9,10] right-curly-bracket[10,11] semicolon[11,12] ident[12,22] colon[22,23] ident[23,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
```

## parses: errors

```
warning[10,11]:unexpected-right-curly-bracket error[27,27]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
color:red;};background:blue
```
