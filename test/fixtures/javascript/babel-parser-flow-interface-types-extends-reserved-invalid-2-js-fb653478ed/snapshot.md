## tokenizes: tokens

```
comment[0,8|2,8|0,2]// name[9,18] name[19,20] extends[21,28] name[29,33] .[33,34] name[34,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[9,18]:unexpected-reserved-word error[19,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (2:0)
```
