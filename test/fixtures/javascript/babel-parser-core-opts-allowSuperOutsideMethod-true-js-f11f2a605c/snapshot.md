## tokenizes: tokens

```
super[0,5] ([5,6] )[6,7] ;[7,8] super[9,14] .[14,15] name[15,23] ;[23,24] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,5]:unexpected-super
```

## prints {"mode":"beautify"}: code

```
throws: 'super' keyword outside a method (1:0)
```
