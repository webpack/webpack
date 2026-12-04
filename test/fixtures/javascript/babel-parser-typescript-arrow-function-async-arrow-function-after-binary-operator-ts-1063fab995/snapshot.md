## tokenizes: tokens

```
num[0,1] +/-[2,3] name[4,9] </>/<=/>=[9,10] name[10,16] </>/<=/>=[16,17] ([17,18] )[18,19] =>[20,22] num[23,24] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:18)
```
