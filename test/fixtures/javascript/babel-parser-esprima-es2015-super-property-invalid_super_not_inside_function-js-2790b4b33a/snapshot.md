## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] super[8,13] ([13,14] )[14,15] ;[15,16] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,13]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (1:8)
```
