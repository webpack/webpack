## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] =[5,6] num[7,8] }[9,10] )[10,11] ;[11,12] end=12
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
