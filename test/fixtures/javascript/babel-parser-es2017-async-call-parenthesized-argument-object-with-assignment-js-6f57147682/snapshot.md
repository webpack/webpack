## tokenizes: tokens

```
name[0,5] ([5,6] {[6,7] name[8,13] =[14,15] num[16,17] }[18,19] )[19,20] ;[20,21] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:invalid-cover-initialized-name
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Shorthand property assignments are valid only in destructuring patterns (1:14)
```
