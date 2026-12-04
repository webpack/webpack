## tokenizes: tokens

```
([0,1] [[1,2] ...[2,5] name[5,6] .[6,7] name[7,8] ][8,9] )[9,10] =>[11,13] num[14,15] ;[15,16] end=16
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
