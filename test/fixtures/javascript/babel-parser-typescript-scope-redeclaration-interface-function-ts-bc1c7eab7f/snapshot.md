## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] function[15,23] name[24,25] ([25,26] )[26,27] {[28,29] }[29,30] end=30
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
