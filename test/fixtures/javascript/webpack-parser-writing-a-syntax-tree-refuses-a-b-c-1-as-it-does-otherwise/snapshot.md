## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] :[4,5] name[6,7] .[7,8] name[8,9] }[10,11] )[11,12] =>[13,15] num[16,17] ;[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,7]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:6)
```
