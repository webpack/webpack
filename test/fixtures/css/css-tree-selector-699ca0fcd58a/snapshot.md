## tokenizes: tokens

```
colon[0,1] function[1,13|1,12] delim[13,14] ident[14,15] comma[15,16] delim[16,17] ident[17,18] left-curly-bracket[18,19] right-parenthesis[19,20] left-curly-bracket[20,21] ident[21,26] colon[26,27] ident[27,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
```

## parses: errors

```
error[31,31]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:-webkit-any(.a,.b{){color:red}
```
