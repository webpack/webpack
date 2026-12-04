## tokenizes: tokens

```
for[0,3] ([3,4] const[4,9] {[10,11] name[12,13] :[13,14] void[15,19] }[20,21] name[22,24] [[25,26] ][26,27] )[27,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,19]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'void' (1:15)
```
