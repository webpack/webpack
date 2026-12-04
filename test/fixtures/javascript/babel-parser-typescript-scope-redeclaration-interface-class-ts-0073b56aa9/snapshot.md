## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] class[15,20] name[21,22] {[23,24] }[24,25] end=25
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
