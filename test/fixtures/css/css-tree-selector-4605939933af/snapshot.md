## tokenizes: tokens

```
colon[0,1] function[1,9|1,8] delim[9,10] ident[10,11] comma[11,12] delim[12,13] ident[13,14] left-curly-bracket[14,15] right-parenthesis[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
```

## parses: tree

```
Stylesheet[0,27]
```

## parses: errors

```
error[27,27]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:matches(.a,.b{){color:red}
```
