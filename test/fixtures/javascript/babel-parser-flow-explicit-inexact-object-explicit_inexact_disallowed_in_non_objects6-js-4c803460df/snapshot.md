## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,17] name[18,19] {[20,21] ...[24,27] ;[27,28] name[31,34] :[34,35] name[36,42] ;[42,43] }[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[8,17]:unexpected-reserved-word error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
