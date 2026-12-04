## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] *[6,7] name[7,8] }[9,10] ;[10,11] end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
