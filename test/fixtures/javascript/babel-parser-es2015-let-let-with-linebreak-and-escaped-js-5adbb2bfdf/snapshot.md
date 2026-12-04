## tokenizes: tokens

```
while[0,5] ([6,7] num[7,8] )[8,9] name[10,13] name[14,20]="a" =[21,22] num[23,24] ;[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:10)
```
