## tokenizes: tokens

```
comment[0,7|2,7|0,2]// name[8,17] name[18,19] {[20,21] name[24,27] :[27,28] name[29,35] ;[35,36] ...[39,42] ;[42,43] name[46,49] :[49,50] name[51,57] ;[57,58] }[59,60] end=61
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
