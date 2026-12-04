## tokenizes: tokens

```
name[0,1] ,[1,2] {[3,4] name[4,5] =[6,7] num[8,9] }[9,10] ?[11,12] name[13,14] :[15,16] ([17,18] )[18,19] =>[20,22] {[23,24] }[24,25] regexp[26,29|27,28]=/=/ ;[29,30] end=31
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
