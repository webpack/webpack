## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] name[3,5] =[5,6] {[6,7] name[7,9] .[9,10] name[10,12] .[12,13] name[13,15] }[15,16] name[17,19] =[19,20] {[20,21] name[21,23] .[23,24] name[24,26] .[26,27] name[27,29] }[29,30] </>/<=/>=[30,31] </>/<=/>=[31,32] name[32,35] </>/<=/>=[35,36] {[36,37] name[37,39] .[39,40] name[40,41] }[41,42] </>/<=/>=[42,43] error[44,51]:malformed-reg-exp-flags end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,1]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
