## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] +/-[4,5] name[5,8] name[11,15] =[15,16] string[16,31|17,30]="&#x0026;&#38;" </>/<=/>=[31,32] name[33,36] name[37,40] </>/<=/>=[41,42] error[43,51]:unterminated-reg-exp end=43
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
