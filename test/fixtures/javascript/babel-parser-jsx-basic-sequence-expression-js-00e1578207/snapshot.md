## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] </>/<=/>=[4,5] {[5,6] ([6,7] name[7,14] .[14,15] name[15,18] ([18,19] string[19,24|20,23]="foo" )[24,25] ,[25,26] name[27,31] .[31,32] name[32,41] ([41,42] name[42,47] )[47,48] )[48,49] }[49,50] </>/<=/>=[50,51] error[52,56]:unterminated-reg-exp end=52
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
