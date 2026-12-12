## tokenizes: tokens

```
ident[0,5] whitespace[5,6] ident[6,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
undefined
```

## prints {"mode":"copy"}: code

```
color red
```
