## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,2] </>/<=/>=[2,3] name[3,6] </>/<=/>=[7,8] name[8,9] name[10,14] =[14,15] string[15,21|16,20]="test" </>/<=/>=[21,22] name[23,26] </>/<=/>=[26,27] error[28,37]:malformed-reg-exp-flags end=28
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
