## tokenizes: tokens

```
[[0,1] ...[1,4] name[4,5] =[6,7] num[8,9] ][9,10] =[11,12] name[13,14] ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:invalid-rest-assignment-pattern
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Rest elements cannot have a default value (1:4)
```
