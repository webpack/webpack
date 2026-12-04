## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] name[18,19] </>/<=/>=[19,20] name[20,21] extends[22,29] name[30,36] =[37,38] {[39,40] name[41,42] :[42,43] name[44,50] }[51,52] </>/<=/>=[52,53] ([53,54] )[54,55] :[55,56] name[57,58] ;[58,59] }[60,61] end=62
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
