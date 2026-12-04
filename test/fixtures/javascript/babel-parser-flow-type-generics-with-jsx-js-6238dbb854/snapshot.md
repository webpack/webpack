## tokenizes: tokens

```
name[0,3] name[4,9] :[9,10] name[11,18] </>/<=/>=[18,19] name[19,22] </>/<=/>=[22,23] =[24,25] </>/<=/>=[26,27] name[27,30] name[31,34] =[34,35] {[35,36] name[36,39] }[39,40] name[41,44] =[44,45] string[45,50|46,49]="img" /[51,52] </>/<=/>=[52,53] ;[53,54] end=55
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
