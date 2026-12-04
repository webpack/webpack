## tokenizes: tokens

```
name[0,9] name[10,13] </>/<=/>=[13,14] name[14,15] </>/<=/>=[15,16] {[17,18] </>/<=/>=[23,24] name[24,25] </>/<=/>=[25,26] ([26,27] name[27,30] :[30,31] name[32,33] )[33,34] :[34,35] name[36,37] ;[37,38] }[39,40] end=41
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
