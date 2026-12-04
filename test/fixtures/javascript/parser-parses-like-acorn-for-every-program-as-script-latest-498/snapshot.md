## tokenizes: tokens

```
name[0,1] ([1,2] {[2,3] name[4,5] =[6,7] num[8,9] }[10,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,7]:invalid-cover-initialized-name
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:6)
```
