## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] whitespace[10,11] delim[11,12] ident[12,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
```

## parses: errors

```
error[24,24]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,24] name="color" important name[0,5] value[7,10]
  value: Ident[7,10] value="red"
```

## prints {"mode":"copy"}: code

```
color: red !import\61 nt
```
