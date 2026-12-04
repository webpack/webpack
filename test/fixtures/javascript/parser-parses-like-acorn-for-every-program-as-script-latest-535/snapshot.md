## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] string[6,9|7,8]="a" }[10,11] ;[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
