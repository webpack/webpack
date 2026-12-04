## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] ([8,9] {[9,10] const[11,16] ,[16,17] if[18,20] ,[20,21] this[22,26] }[27,28] )[28,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,16]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'const' (1:11)
```
