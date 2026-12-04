## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] name[3,4] :[4,5] name[5,8] =[8,9] string[9,14|10,13]="bar" </>/<=/>=[14,15] {[16,17] name[17,22] }[22,23] </>/<=/>=[24,25] name[25,26] </>/<=/>=[26,27] </>/<=/>=[27,28] name[28,29] /[30,31] </>/<=/>=[31,32] </>/<=/>=[32,33] error[34,39]:malformed-reg-exp-flags end=34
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
