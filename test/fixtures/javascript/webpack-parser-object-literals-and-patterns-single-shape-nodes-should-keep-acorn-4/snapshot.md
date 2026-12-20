## tokenizes: tokens

```
name[0,1] =[2,3] {[4,5] name[6,7] =[8,9] num[10,11] }[12,13] ;[13,14] end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,9]:invalid-cover-initialized-name
```

## prints {"mode":"beautify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:8)
```
