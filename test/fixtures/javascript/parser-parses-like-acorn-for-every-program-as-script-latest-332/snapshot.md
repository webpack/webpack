## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] ([7,8] )[8,9] {[10,11] function[12,20] name[21,22] ([22,23] )[23,24] {[25,26] super[27,32] .[32,33] name[33,34] }[35,36] }[37,38] }[39,40] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[27,32]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (1:27)
```
