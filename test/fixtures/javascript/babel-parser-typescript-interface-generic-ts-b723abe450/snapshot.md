## tokenizes: tokens

```
name[0,9] name[10,11] </>/<=/>=[11,12] name[12,13] extends[14,21] name[22,28] =[29,30] {[31,32] name[33,34] :[34,35] name[36,42] }[43,44] </>/<=/>=[44,45] {[46,47] }[47,48] end=49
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
