## tokenizes: tokens

```
name[0,1] =[2,3] ([4,5] ([5,6] name[6,7] ,[7,8] name[9,10] )[10,11] )[11,12] =>[13,15] num[16,17] ;[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[5,6]:invalid-parenthesized-assignment error[6,7]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Parenthesized pattern (1:5)
```
