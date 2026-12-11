## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,10] left-square-bracket[10,11] ident[11,15] delim[15,16] string[16,20|17,19] right-square-bracket[20,21] right-parenthesis[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
```

## parses: errors

```
error[22,22]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:is(.class[attr=" a"])
```
