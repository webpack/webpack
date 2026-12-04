## tokenizes: tokens

```
([0,1] {[1,2] name[3,4] ([4,5] )[5,6] {[7,8] }[8,9] }[10,11] =[12,13] name[14,15] )[15,16] ;[16,17] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,5]:invalid-lhs
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Assigning to rvalue (1:4)
```
