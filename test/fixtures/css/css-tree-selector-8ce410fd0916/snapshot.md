## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] left-curly-bracket[7,8] right-parenthesis[8,9] left-curly-bracket[9,10] ident[10,15] colon[15,16] ident[16,19] right-curly-bracket[19,20] end=20
```

## parses: tree

```
Stylesheet[0,20]
```

## parses: errors

```
error[20,20]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:not(.a{){color:red}
```
