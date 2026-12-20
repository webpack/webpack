## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] left-curly-bracket[11,12] right-parenthesis[12,13] left-curly-bracket[13,14] ident[14,19] colon[19,20] ident[20,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
```

## parses: errors

```
error[24,24]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:matches(.a{){color:red}
```
