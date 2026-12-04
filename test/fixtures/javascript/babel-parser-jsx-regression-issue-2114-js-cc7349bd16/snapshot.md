## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] name[5,12] =[12,13] string[13,43|14,42]="^([w.-]+s)*[w.-]+s?$" </>/<=/>=[43,44] </>/<=/>=[44,45] error[46,51]:unterminated-reg-exp end=46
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
