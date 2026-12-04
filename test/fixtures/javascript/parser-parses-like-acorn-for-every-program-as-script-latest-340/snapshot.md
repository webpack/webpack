## tokenizes: tokens

```
new[0,3] .[3,4] name[4,10] =[11,12] num[13,14] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,3]:unexpected-new-target error[0,3]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'new.target' can only be used in functions and class static block (1:0)
```
