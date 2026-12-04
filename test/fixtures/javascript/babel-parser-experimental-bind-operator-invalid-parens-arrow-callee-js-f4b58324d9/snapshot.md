## tokenizes: tokens

```
name[0,1] :[1,2] :[2,3] ([3,4] name[4,5] )[5,6] =>[7,9] num[10,11] end=12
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
