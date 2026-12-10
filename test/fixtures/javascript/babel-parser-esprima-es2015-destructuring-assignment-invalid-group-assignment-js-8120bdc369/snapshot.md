## tokenizes: tokens

```
([0,1] name[1,2] ,[2,3] name[3,4] )[4,5] =[5,6] ([6,7] name[7,8] ,[8,9] name[9,10] )[10,11] ;[11,12] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[1,2]:invalid-lhs
```

## prints {"mode":"beautify"}: code

```
throws: Assigning to rvalue (1:1)
```
