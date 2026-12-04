## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[14,17] :[17,18] ([19,20] )[20,21] =>[22,24] name[25,31] ;[31,32] }[33,34] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
