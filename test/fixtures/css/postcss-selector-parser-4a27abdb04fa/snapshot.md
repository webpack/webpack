## tokenizes: tokens

```
left-square-bracket[0,1] left-square-bracket[1,2] left-square-bracket[2,3] left-square-bracket[3,4] left-square-bracket[4,5] left-square-bracket[5,6] left-square-bracket[6,7] left-square-bracket[7,8] left-square-bracket[8,9] left-square-bracket[9,10] left-square-bracket[10,11] left-curly-bracket[11,12] ident[12,17] colon[17,18] ident[18,21] right-curly-bracket[21,22] end=22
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
[[[[[[[[[[[{color:red}
```
