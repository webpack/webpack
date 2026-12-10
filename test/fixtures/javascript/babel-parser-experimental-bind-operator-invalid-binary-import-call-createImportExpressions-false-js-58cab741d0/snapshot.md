## tokenizes: tokens

```
name[0,1] :[1,2] :[2,3] import[3,9] ([9,10] string[10,15|11,14]="foo" )[15,16] end=17
```

## parses: tree

```
undefined
```

## parses: errors

```
error[2,3]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:2)
```
