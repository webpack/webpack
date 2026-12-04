## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] ([7,8] this[8,12] :[12,13] name[14,20] )[20,21] =>[22,24] void[25,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
