## tokenizes: tokens

```
const[0,5] name[6,9] =[10,11] ([12,13] {[13,14] name[15,20] =[21,22] true[23,27] }[28,29] )[29,30] ;[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,22]:invalid-cover-initialized-name
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:21)
```
