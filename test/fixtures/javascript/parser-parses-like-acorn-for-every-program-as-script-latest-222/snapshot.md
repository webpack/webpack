## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] name[5,6] ,[6,7] name[8,9] )[9,10] =[11,12] num[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:5)
```
