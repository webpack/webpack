## tokenizes: tokens

```
</>/<=/>=[0,1] name[2,5] =[5,6] string[6,12|7,11]="nope" </>/<=/>=[12,13] </>/<=/>=[13,14] error[15,16]:unterminated-reg-exp end=15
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
