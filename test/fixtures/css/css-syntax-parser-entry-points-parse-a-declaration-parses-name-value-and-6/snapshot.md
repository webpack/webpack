## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] right-curly-bracket[3,4] ident[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
```

## parses: errors

```
warning[3,4]:unexpected-right-curly-bracket error[5,5]:eof-in-qualified-rule
```

## parses {"entry":"parseADeclaration"}: tree

```
undefined
```

## prints {"mode":"copy"}: code

```
a b}c
```
