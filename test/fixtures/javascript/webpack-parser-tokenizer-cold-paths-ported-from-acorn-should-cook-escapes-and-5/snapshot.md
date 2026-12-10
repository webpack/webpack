## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] num[8,9] }[10,11] end=11
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,11]:unterminated-template
```

## prints {"mode":"beautify"}: code

```
throws: Unterminated template literal (1:11)
```
