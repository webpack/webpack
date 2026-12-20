## tokenizes: tokens

```
ident[0,7] colon[7,8] string[8,12|9,11] semicolon[12,13] ident[13,18] colon[18,19] ident[19,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
```

## parses: errors

```
error[22,22]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
content:'\'';color:red
```
