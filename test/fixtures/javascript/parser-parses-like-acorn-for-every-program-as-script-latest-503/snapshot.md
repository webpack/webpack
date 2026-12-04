## tokenizes: tokens

```
[[0,1] name[1,2] _=[3,5] num[6,7] ][7,8] =[9,10] name[11,12] ;[12,13] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,2]:missing-eq-in-assignment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Only '=' operator can be used for specifying default value. (1:2)
```
