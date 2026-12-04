## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] ([18,19] name[19,20] :[20,21] name[22,28] )[28,29] :[29,30] void[31,35] ;[35,36] }[37,38] end=39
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
