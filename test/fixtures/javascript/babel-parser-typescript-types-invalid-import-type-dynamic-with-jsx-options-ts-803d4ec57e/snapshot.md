## tokenizes: tokens

```
name[0,3] name[4,5] :[5,6] typeof[7,13] import[14,20] ([20,21] string[21,31|22,30]="foo.json" ,[31,32] </>/<=/>=[33,34] name[34,52] name[53,57] =[57,58] string[58,64|59,63]="json" /[64,65] </>/<=/>=[65,66] )[66,67] end=68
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
