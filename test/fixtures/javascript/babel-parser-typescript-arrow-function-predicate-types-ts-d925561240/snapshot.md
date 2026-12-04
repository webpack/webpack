## tokenizes: tokens

```
([0,1] name[1,2] :[2,3] name[4,7] )[7,8] :[8,9] name[10,11] name[12,14] name[15,21] =>[22,24] true[25,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:2)
```
