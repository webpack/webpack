## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] :[7,8] ([9,10] )[10,11] =>[12,14] super[15,20] .[20,21] name[21,22] }[23,24] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,20]:unexpected-super
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'super' keyword outside a method (1:15)
```
