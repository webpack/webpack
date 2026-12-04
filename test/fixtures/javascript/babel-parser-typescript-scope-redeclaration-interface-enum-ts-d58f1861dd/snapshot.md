## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] }[13,14] name[15,19] name[20,21] {[22,23] }[23,24] end=24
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
