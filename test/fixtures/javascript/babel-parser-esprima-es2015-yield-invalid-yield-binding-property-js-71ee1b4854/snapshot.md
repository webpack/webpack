## tokenizes: tokens

```
var[0,3] {[4,5] name[5,6] :[6,7] name[8,9] =[10,11] name[12,17] num[18,19] }[19,20] =[21,22] name[23,24] ;[24,25] end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[12,17]:unexpected-reserved-word error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'yield' is reserved (1:12)
```
