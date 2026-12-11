## tokenizes: tokens

```
colon[0,1] function[1,7|1,6] delim[7,8] ident[8,9] left-curly-bracket[9,10] right-parenthesis[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
```

## parses: errors

```
error[22,22]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:where(.a{){color:red}
```
