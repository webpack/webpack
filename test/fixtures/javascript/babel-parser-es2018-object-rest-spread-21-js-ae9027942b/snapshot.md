## tokenizes: tokens

```
([0,1] {[1,2] ...[2,5] name[5,6] =[7,8] num[9,10] }[10,11] =[12,13] {[14,15] }[15,16] )[16,17] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-rest-assignment-pattern
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Rest elements cannot have a default value (1:5)
```
