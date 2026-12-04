## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] </>/<=/>=[4,5] {[5,6] string[6,9|7,8]=">" }[9,10] </>/<=/>=[10,11] error[12,16]:unterminated-reg-exp end=12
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
