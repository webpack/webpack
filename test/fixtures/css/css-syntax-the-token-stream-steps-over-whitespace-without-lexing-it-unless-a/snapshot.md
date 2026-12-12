## tokenizes: tokens

```
whitespace[0,4] ident[4,5] whitespace[5,6] ident[6,7] end=7
```

## parses: tree

```
Stylesheet[0,7]
```

## parses: errors

```
error[7,7]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
" \t\n\fa b"
```
