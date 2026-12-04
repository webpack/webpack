## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] ,[5,6] ...[6,9] name[9,10] ,[10,11] )[12,13] ;[13,14] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:6)
```
