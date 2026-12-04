## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] num[10,11] ;[11,12] name[13,22] name[23,24] {[25,26] }[26,27] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[13,22]:unexpected-reserved-word error[23,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
