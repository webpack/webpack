## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,31|22,30]="foo.json" ,[31,32] {[33,34] string[35,41|36,40]="with" :[41,42] {[43,44] name[45,49] :[49,50] string[51,57|52,56]="json" }[58,59] }[60,61] )[61,62] ;[62,63] end=64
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
