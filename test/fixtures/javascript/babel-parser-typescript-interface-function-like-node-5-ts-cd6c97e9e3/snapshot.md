## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] </>/<=/>=[21,22] name[22,23] </>/<=/>=[23,24] ([24,25] name[25,26] :[26,27] name[28,34] )[34,35] :[35,36] void[37,41] ;[41,42] }[43,44] end=45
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
