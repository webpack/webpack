## tokenizes: tokens

```
colon[0,1] function[1,14|1,13] delim[14,15] ident[15,16] left-curly-bracket[16,17] right-parenthesis[17,18] left-curly-bracket[18,19] ident[19,24] colon[24,25] ident[25,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
```

## parses: errors

```
error[29,29]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:host-context(.a{){color:red}
```
