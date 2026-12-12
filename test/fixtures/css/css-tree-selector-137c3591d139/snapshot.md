## tokenizes: tokens

```
colon[0,1] function[1,6|1,5] delim[6,7] ident[7,8] left-curly-bracket[8,9] right-parenthesis[9,10] left-curly-bracket[10,11] ident[11,16] colon[16,17] ident[17,20] right-curly-bracket[20,21] end=21
```

## parses: tree

```
Stylesheet[0,21]
```

## parses: errors

```
error[21,21]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:host(.a{){color:red}
```
