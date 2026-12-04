## tokenizes: tokens

```
([0,1] {[1,2] name[2,5] :[5,6] num[7,8] ,[8,9] name[10,13] :[13,14] string[15,20|16,19]="hey" }[20,21] :[21,22] {[23,24] name[24,27] :[27,28] name[29,35] ;[35,36] name[37,40] :[40,41] name[42,48] }[48,49] )[49,50] end=50
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:21)
```
