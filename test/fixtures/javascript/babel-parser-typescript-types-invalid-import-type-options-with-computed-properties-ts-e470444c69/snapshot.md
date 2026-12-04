## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,31|22,30]="foo.json" ,[31,32] {[33,34] with[35,39] :[39,40] {[41,42] [[43,44] string[44,50|45,49]="type" ][50,51] :[51,52] string[53,59|54,58]="json" }[60,61] }[62,63] )[63,64] ;[64,65] end=66
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
