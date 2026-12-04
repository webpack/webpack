## tokenizes: tokens

```
name[0,1] name[2,3] name[4,5] ([5,6] name[6,7] ,[7,8] )[8,9] name[10,11] =[12,13] [[14,15] name[15,16] ,[16,17] ][17,18] return[19,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,25]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (5:0)
```
