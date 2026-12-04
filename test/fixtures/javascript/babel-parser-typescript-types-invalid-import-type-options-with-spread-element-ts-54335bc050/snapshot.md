## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,31|22,30]="foo.json" ,[31,32] {[33,34] with[35,39] :[39,40] {[41,42] name[43,47] :[47,48] string[49,55|50,54]="json" ,[55,56] ...[57,60] name[60,70] }[71,72] }[73,74] )[74,75] ;[75,76] end=77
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
