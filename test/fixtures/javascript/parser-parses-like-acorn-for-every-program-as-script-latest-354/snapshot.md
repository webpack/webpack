## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] name[7,8] }[8,9] end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,9]:unterminated-template
```

## prints {"mode":"beautify"}: code

```
throws: Unterminated template literal (1:9)
```
