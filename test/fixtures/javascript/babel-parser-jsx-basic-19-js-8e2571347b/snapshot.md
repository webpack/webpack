## tokenizes: tokens

```
</>/<=/>=[0,1] name[1,4] name[5,8] =[8,9] string[9,18|10,17]="leading" name[19,23] =[23,24] string[24,35|25,34]="attribute" {[36,37] ...[37,40] name[40,45] }[45,46] </>/<=/>=[46,47] </>/<=/>=[47,48] error[49,53]:unterminated-reg-exp end=49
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
