## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] ([14,15] )[15,16] :[16,17] name[18,24] ;[24,25] }[26,27] end=27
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
