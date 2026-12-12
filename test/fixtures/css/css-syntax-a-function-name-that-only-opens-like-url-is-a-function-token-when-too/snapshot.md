## tokenizes: tokens

```
function[0,2|0,1] ident[2,3] right-parenthesis[3,4] end=4
```

## parses: tree

```
Stylesheet[0,4]
```

## parses: errors

```
error[4,4]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
u(a)
```
