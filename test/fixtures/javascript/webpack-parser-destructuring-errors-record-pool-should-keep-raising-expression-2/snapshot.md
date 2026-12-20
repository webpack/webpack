## tokenizes: tokens

```
name[0,1] ([1,2] {[2,3] name[3,4] =[5,6] num[7,8] }[8,9] )[9,10] ;[10,11] end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:invalid-cover-initialized-name
```

## prints {"mode":"beautify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:5)
```
