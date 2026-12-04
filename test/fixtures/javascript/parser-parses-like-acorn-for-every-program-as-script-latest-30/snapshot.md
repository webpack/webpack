## tokenizes: tokens

```
([0,1] {[1,2] name[3,12] :[12,13] num[14,15] ,[15,16] name[17,26] :[26,27] num[28,29] }[30,31] =[32,33] name[34,35] )[35,36] ;[36,37] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:14)
```
