## tokenizes: tokens

```
name[0,9] name[10,12] </>/<=/>=[12,13] name[13,14] </>/<=/>=[14,15] {[16,17] }[17,18] end=20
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
