## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] *[6,7] name[7,8] :[8,9] num[10,11] }[12,13] ;[13,14] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
