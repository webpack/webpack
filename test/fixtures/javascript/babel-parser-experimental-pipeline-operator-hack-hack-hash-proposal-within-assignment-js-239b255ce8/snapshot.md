## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] |[6,7] </>/<=/>=[7,8] error[10,10]:invalid-or-unexpected-token end=10
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
