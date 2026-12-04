## tokenizes: tokens

```
name[0,1] comment[2,9|4,9|2,4]// name[10,11] comment[12,23|14,21|12,14]/* name[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,25]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:14)
```
