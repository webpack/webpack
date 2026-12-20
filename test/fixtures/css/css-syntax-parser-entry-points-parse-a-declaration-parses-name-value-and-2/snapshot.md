## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] whitespace[10,11] delim[11,12] ident[12,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
```

## parses: errors

```
error[21,21]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,21] name="color" important name[0,5] value[7,10]
  value: Ident[7,10] value="red"
```

## prints {"mode":"copy"}: code

```
color: red !important
```
