## tokenizes: tokens

```
num[0,2] |[3,4] </>/<=/>=[4,5] name[6,7] =>[8,10] name[11,12] +/-[13,14] error[15,15]:invalid-or-unexpected-token end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:4)
```
