## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] ident[6,7] delim[7,8] ident[8,11] right-parenthesis[11,12] end=12
```

## parses: tree

```
Stylesheet[0,12]
```

## parses: errors

```
error[12,12]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:lang(a.bar)
```
