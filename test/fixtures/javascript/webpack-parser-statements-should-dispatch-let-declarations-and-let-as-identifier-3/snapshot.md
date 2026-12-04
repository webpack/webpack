## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] name[7,10] [[11,12] name[12,13] ][13,14] =[15,16] num[17,18] ;[18,19] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
