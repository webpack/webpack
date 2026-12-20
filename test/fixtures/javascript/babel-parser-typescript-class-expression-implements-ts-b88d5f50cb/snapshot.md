## tokenizes: tokens

```
([0,1] class[1,6] name[7,17] name[18,19] .[19,20] name[20,21] </>/<=/>=[21,22] name[22,23] </>/<=/>=[23,24] {[25,26] }[26,27] )[27,28] ;[28,29] ([30,31] class[31,36] name[37,38] name[39,49] name[50,51] .[51,52] name[52,53] </>/<=/>=[53,54] name[54,55] </>/<=/>=[55,56] {[57,58] }[58,59] )[59,60] ;[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[7,17]:unexpected-reserved-word warning[7,17]:strict-eval-arguments-binding error[18,19]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'implements' is reserved (1:7)
```
