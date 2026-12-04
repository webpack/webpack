## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[16,17] :[17,18] name[19,25] comment[26,33|28,31|26,28]/* ,[33,34] comment[35,42|37,40|35,37]/* }[43,44] end=45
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
