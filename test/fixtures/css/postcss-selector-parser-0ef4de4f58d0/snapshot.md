## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] left-square-bracket[5,6] ident[6,10] delim[10,11] string[11,17|12,16] right-square-bracket[17,18] colon[18,19] function[19,23|19,22] left-square-bracket[23,24] ident[24,28] delim[28,29] string[29,35|30,34] right-square-bracket[35,36] right-parenthesis[36,37] left-curly-bracket[37,38] ident[38,43] colon[43,44] ident[44,47] right-curly-bracket[47,48] end=48
```

## parses: tree

```
Stylesheet[0,48]
```

## parses: errors

```
error[48,48]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:not([attr="test"]:not([attr="test"]){color:red}
```
