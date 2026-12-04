## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] [[18,19] name[19,25] .[25,26] name[26,34] ][34,35] :[35,36] name[37,43] ;[43,44] [[49,50] name[50,56] .[56,57] name[57,65] ][65,66] ?[66,67] :[67,68] name[69,75] ;[75,76] }[77,78] end=79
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
