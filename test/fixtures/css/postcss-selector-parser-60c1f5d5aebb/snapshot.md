## tokenizes: tokens

```
left-square-bracket[0,1] ident[1,5] delim[5,6] string[6,13|7,12] right-square-bracket[13,14] left-square-bracket[14,15] ident[15,19] left-curly-bracket[19,20] ident[20,25] colon[25,26] ident[26,29] right-curly-bracket[29,30] end=30
```

## parses: tree

```
Stylesheet[0,30]
```

## parses: errors

```
error[30,30]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
[name="james"][href{color:red}
```
