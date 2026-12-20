## tokenizes: tokens

```
comment[0,53|2,51|0,2]/* </>/<=/>=[55,56] name[56,57] name[58,62] =[62,63] string[63,66|64,65]="b" </>/<=/>=[66,67] {[67,68] name[68,69] }[69,70] </>/<=/>=[70,71] error[72,74]:unterminated-reg-exp end=72
```

## parses: tree

```
undefined
```

## parses: errors

```
error[55,56]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (5:0)
```
