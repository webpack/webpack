## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] function[9,17] ([18,19] )[19,20] {[21,22] super[23,28] .[28,29] name[29,30] }[31,32] }[33,34] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,28]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (1:23)
```
