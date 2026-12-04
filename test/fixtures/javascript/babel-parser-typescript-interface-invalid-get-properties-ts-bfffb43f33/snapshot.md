## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[22,25] :[25,26] name[27,33] ;[33,34] }[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
