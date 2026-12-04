## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,31|22,30]="foo.json" ,[31,32] {[33,34] with[35,39] :[39,40] {[41,42] name[43,47] :[47,48] string[49,55|50,54]="json" }[56,57] ,[57,58] }[59,60] )[60,61] ;[61,62] end=63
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
