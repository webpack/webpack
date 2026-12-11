## tokenizes: tokens

```
ident[0,4] whitespace[4,7] ident[7,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
```

## parses: errors

```
warning[20,21]:unexpected-right-curly-bracket error[21,21]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
h1\    h2\{color:red}
```
