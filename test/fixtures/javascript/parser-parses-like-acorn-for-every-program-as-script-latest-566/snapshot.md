## tokenizes: tokens

```
name[0,1] =[2,3] name[4,9] ([10,11] name[11,12] )[12,13] =>[14,16] num[17,18] ;[18,19] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:4)
```
