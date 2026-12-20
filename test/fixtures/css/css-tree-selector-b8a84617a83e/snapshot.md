## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,9] comma[9,10] delim[10,11] ident[11,12] left-curly-bracket[12,13] right-parenthesis[13,14] left-curly-bracket[14,15] ident[15,20] colon[20,21] ident[21,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
```

## parses: errors

```
error[25,25]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:where(.a,.b{){color:red}
```
