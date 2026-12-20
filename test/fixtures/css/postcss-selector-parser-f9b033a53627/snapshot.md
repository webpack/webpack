## tokenizes: tokens

```
ident[0,9] colon[9,10] ident[10,13] right-curly-bracket[13,14] end=14
```

## parses: tree

```
Stylesheet[0,14]
```

## parses: errors

```
warning[13,14]:unexpected-right-curly-bracket error[14,14]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
h1\{color:red}
```
