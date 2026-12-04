## tokenizes: tokens

```
([0,1] name[1,2] .[2,3] name[3,4] )[4,5] =>[6,8] num[9,10] ;[10,11] end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[1,2]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:1)
```
