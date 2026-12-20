## tokenizes: tokens

```
([0,1] string[1,6|2,5]="foo" ,[6,7] )[7,8] end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,8]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:7)
```
