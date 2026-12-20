## tokenizes: tokens

```
colon[0,1] function[1,5|1,4] delim[5,6] ident[6,7] comma[7,8] delim[8,9] ident[9,10] left-curly-bracket[10,11] right-parenthesis[11,12] left-curly-bracket[12,13] ident[13,18] colon[18,19] ident[19,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
```

## parses: errors

```
error[23,23]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
:has(.a,.b{){color:red}
```
