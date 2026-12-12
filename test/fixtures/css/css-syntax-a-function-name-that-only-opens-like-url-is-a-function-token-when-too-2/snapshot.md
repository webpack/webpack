## tokenizes: tokens

```
function[0,3|0,2] ident[3,4] right-parenthesis[4,5] end=5
```

## parses: tree

```
Stylesheet[0,5]
```

## parses: errors

```
error[5,5]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
ur(a)
```
