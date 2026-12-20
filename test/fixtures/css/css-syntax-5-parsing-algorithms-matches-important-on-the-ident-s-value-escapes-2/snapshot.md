## tokenizes: tokens

```
ident[0,1] colon[1,2] ident[2,3] whitespace[3,4] delim[4,5] ident[5,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## parses: errors

```
error[17,17]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,17] name="a" important name[0,1] value[2,3]
  value: Ident[2,3] value="b"
```

## prints {"mode":"copy"}: code

```
a:b !imp\6f rtant
```
