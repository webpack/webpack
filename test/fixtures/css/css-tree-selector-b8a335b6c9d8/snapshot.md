## tokenizes: tokens

```
colon[0,1] function[1,4|1,3] delim[4,5] ident[5,6] left-curly-bracket[6,7] right-parenthesis[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
```

## parses: errors

```
error[19,19]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:is(.a{){color:red}
```
