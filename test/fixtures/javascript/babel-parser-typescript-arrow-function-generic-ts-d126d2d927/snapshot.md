## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] </>/<=/>=[2,3] ([3,4] name[4,5] :[5,6] name[7,8] )[8,9] :[9,10] name[11,12] =>[13,15] name[16,17] ;[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
