## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] [[9,10] name[10,11] ,[11,12] name[13,14] ][14,15] =[16,17] error[19,19]:invalid-or-unexpected-token end=19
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
