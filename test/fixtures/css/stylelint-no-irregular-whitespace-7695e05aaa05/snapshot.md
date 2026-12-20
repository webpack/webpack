## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] left-square-bracket[5,6] ident[6,13] delim[13,14] string[14,19|15,18] right-square-bracket[19,20] right-parenthesis[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
```

## parses: errors

```
error[21,21]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:not([data-id="a b"])
```
