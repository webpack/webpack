## tokenizes: tokens

```
ident[0,1] whitespace[1,2] delim[2,3] ident[3,6] delim[6,7] whitespace[7,8] ident[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
```

## parses: errors

```
error[9,9]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a /foo/ b
```
