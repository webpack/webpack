## tokenizes: tokens

```
num[0,2] |[3,4] </>/<=/>=[4,5] ([6,7] error[7,7]:invalid-or-unexpected-token end=7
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
