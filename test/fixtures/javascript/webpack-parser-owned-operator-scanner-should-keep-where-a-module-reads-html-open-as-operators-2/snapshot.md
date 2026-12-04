## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] num[8,9] ,[9,10] name[11,12] =[13,14] num[15,16] </>/<=/>=[17,18] !/~[18,19] ++/--[19,21] name[21,22] return[23,29] ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,29]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:0)
```
