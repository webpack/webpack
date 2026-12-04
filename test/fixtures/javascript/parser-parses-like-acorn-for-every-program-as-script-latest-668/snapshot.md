## tokenizes: tokens

```
([0,1] [[1,2] name[2,3] .[3,4] name[4,5] ][5,6] )[6,7] =>[8,10] num[11,12] ;[12,13] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:2)
```
