## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] ident[4,9] left-square-bracket[9,10] ident[10,14] delim[14,15] string[15,26|16,25] right-square-bracket[26,27] right-parenthesis[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
```

## parses: errors

```
error[28,28]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:is(input[type="checkbox "])
```
