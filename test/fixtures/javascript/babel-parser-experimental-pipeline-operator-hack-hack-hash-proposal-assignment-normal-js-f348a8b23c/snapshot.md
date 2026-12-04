## tokenizes: tokens

```
name[0,5] |[6,7] </>/<=/>=[7,8] ([9,10] [[10,11] name[11,12] ,[12,13] name[14,15] ][15,16] =[17,18] error[20,20]:invalid-or-unexpected-token end=20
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
