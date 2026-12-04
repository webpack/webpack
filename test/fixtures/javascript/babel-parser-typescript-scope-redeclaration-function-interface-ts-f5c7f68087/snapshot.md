## tokenizes: tokens

```
function[0,8] name[9,10] ([10,11] )[11,12] {[13,14] }[14,15] name[16,25] name[26,27] {[28,29] }[29,30] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[16,25]:unexpected-reserved-word error[26,27]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
