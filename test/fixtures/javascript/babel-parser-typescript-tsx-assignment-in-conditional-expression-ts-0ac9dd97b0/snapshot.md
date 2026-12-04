## tokenizes: tokens

```
name[0,3] name[4,5] =[6,7] num[8,9] name[11,12] ==/!=/===/!==[13,15] num[16,17] ?[18,19] ([20,21] name[21,22] =[23,24] </>/<=/>=[25,26] name[26,28] </>/<=/>=[28,29] num[29,32] </>/<=/>=[32,33] error[34,57]:malformed-reg-exp-flags end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[25,26]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:14)
```
