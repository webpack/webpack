## tokenizes: tokens

```
whitespace[0,2] ident[2,3] whitespace[3,4] ident[4,5] whitespace[5,6] end=6
```

## parses: tree

```
Stylesheet[0,6]
```

## parses: errors

```
error[6,6]:eof-in-qualified-rule
```

## parses {"entry":"parseARule"}: tree

```
undefined
```

## parses {"entry":"parseARule"}: errors

```
error[6,6]:eof-in-qualified-rule
```
