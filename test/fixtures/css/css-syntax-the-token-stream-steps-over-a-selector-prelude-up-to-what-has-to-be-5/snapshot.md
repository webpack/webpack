## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-parenthesis[2,3] ident[3,4] right-parenthesis[4,5] end=5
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
a (b)
```
