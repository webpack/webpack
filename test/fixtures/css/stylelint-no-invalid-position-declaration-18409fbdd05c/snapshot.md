## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] semicolon[10,11] whitespace[11,12] ident[12,17] colon[17,18] whitespace[18,19] ident[19,23] semicolon[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
```

## parses: errors

```
error[24,24]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
--foo: red;
color: blue;
```
