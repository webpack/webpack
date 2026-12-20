## tokenizes: tokens

```
ident[0,5] colon[5,6] whitespace[6,7] ident[7,10] end=10
```

## parses: tree

```
Stylesheet[0,10]
```

## parses: errors

```
error[10,10]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
Declaration[0,10] name="color" name[0,5] value[7,10]
  value: Ident[7,10] value="red"
```

## prints {"mode":"copy"}: code

```
color: red
```
