## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] [[14,15] [[15,16] num[16,17] ][17,18] ][18,19] :[19,20] name[21,27] }[28,29] end=30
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
