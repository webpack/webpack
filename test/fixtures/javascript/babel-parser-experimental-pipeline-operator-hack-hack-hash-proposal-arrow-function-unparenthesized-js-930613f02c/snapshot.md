## tokenizes: tokens

```
num[0,2] |[3,4] </>/<=/>=[4,5] name[6,7] =>[8,10] name[11,12] +/-[13,14] error[16,16]:invalid-or-unexpected-token end=16
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:4)
```
