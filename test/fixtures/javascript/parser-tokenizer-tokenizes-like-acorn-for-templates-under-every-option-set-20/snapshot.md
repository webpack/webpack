## tokenizes: tokens

```
`[0,1] template[1,1] ${[1,3] name[3,4] }[4,5] end=5
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,5]:unterminated-template
```

## prints {"mode":"beautify"}: code

```
throws: Unterminated template literal (1:5)
```
