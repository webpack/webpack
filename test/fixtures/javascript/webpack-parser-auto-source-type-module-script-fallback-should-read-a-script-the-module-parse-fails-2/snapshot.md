## tokenizes: tokens

```
var[0,3] name[4,9] =[10,11] num[12,13] </>/<=/>=[14,15] !/~[15,16] ++/--[16,18] name[18,23] return[24,30] ;[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,30]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:0)
```
