## tokenizes: tokens

```
ident[0,6] colon[6,7] whitespace[7,8] hash[8,15|9,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
```

## parses: errors

```
error[15,15]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
stroke: #00ff00
```
