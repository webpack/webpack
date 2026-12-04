## tokenizes: tokens

```
name[0,1] =[2,3] num[4,5] ++/--[6,8] </>/<=/>=[8,9] num[10,11] ;[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:4)
```
