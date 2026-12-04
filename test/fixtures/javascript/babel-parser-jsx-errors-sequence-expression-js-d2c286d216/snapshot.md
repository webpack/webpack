## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] </>/<=/>=[4,5] {[5,6] name[6,13] .[13,14] name[14,17] ([17,18] string[18,23|19,22]="foo" )[23,24] ,[24,25] name[26,30] .[30,31] name[31,40] ([40,41] name[41,46] )[46,47] }[47,48] </>/<=/>=[48,49] error[50,54]:unterminated-reg-exp end=50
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
