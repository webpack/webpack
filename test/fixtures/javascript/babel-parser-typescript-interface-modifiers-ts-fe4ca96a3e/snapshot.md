## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[18,26] name[27,28] :[28,29] name[30,36] ;[36,37] }[38,39] end=40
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
