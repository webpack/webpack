## tokenizes: tokens

```
new[0,3] import[4,10] ([10,11] string[11,16|12,15]="foo" )[16,17] ;[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
error[10,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:10)
```
