## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] =[5,6] num[7,8] ,[8,9] name[10,11] :[11,12] name[13,14] }[15,16] )[16,17] ;[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-cover-initialized-name
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:5)
```
