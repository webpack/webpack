## tokenizes: tokens

```
name[0,9] name[10,12] {[13,14] }[14,15] name[16,25] name[26,35] {[36,37] }[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
