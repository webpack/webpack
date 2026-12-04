## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] }[15,16] export[18,24] name[25,29] {[30,31] name[32,35] }[36,37] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
