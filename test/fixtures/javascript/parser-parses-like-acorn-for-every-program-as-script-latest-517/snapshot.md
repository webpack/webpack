## tokenizes: tokens

```
name[0,3] [[4,5] ([5,6] name[6,7] )[7,8] ][8,9] =[10,11] name[12,13] ;[13,14] end=14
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
