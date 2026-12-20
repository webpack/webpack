## tokenizes: tokens

```
delim[0,1] ident[1,2] whitespace[2,3] delim[3,4] ident[4,5] whitespace[5,6] left-square-bracket[6,7] ident[7,13] delim[13,14] left-curly-bracket[14,15] right-square-bracket[15,16] left-curly-bracket[16,17] ident[17,22] colon[22,23] ident[23,26] right-curly-bracket[26,27] end=27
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
.a .b [data-c={]{color:red}
```
