## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] delim[6,7] ident[7,8] left-curly-bracket[8,9] ident[9,14] colon[14,15] ident[15,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
```

## parses: errors

```
error[19,19]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a[href=x{color:red}
```
