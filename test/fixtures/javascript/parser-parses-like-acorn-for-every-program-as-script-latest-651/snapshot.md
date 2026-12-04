## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] ++/--[6,8] /[8,9] name[9,10] /[10,11] name[11,12] .[12,13] name[13,17] ([17,18] name[18,19] )[19,20] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,12]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (2:2)
```
