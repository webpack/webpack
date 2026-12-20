## tokenizes: tokens

```
([0,1] {[1,2] name[2,3] =[4,5] num[6,7] }[7,8] )[8,9] ;[9,10] end=10
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:invalid-cover-initialized-name
```

## prints {"mode":"beautify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:4)
```
