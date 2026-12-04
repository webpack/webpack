## tokenizes: tokens

```
([0,1] name[1,2] :[2,3] name[4,10] )[10,11] :[11,12] name[13,19] =>[20,22] name[23,24] ;[24,25] end=26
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
