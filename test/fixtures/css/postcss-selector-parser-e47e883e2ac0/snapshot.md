## tokenizes: tokens

```
ident[0,1] left-square-bracket[1,2] ident[2,6] left-curly-bracket[6,7] ident[7,12] colon[12,13] ident[13,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
```

## parses: errors

```
error[17,17]:eof-in-qualified-rule
```

## prints {"mode":"copy"}: code

```
a[href{color:red}
```
