## tokenizes: tokens

```
[[0,1] ([1,2] {[2,3] name[4,13] :[13,14] num[15,16] ,[16,17] name[18,27] :[27,28] num[29,30] }[31,32] )[32,33] ][33,34] =[35,36] name[37,38] ;[38,39] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[18,27]:duplicate-proto warning[1,2]:invalid-lhs error[15,16]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Redefinition of __proto__ property (1:18)
```
