## tokenizes: tokens

```
name[0,9] name[10,11] extends[12,19] name[20,21] </>/<=/>=[21,22] name[22,23] </>/<=/>=[23,24] ,[24,25] name[26,27] </>/<=/>=[27,28] name[28,29] </>/<=/>=[29,30] {[31,32] }[32,33] end=34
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
