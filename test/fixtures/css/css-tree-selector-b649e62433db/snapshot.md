## tokenizes: tokens

```
colon[0,1] function[1,10|1,9] delim[10,11] ident[11,12] comma[12,13] delim[13,14] ident[14,15] left-curly-bracket[15,16] right-parenthesis[16,17] left-curly-bracket[17,18] ident[18,23] colon[23,24] ident[24,27] right-curly-bracket[27,28] end=28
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
:-moz-any(.a,.b{){color:red}
```
