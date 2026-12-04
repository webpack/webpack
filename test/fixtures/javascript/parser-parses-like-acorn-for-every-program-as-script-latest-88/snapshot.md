## tokenizes: tokens

```
name[0,1] =[2,3] [[4,5] num[5,6] ][6,7] =[8,9] num[10,11] ;[11,12] end=12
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
