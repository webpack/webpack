## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[14,15] :[15,16] name[17,23] =[24,25] num[26,27] ;[27,28] }[28,29] end=30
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
