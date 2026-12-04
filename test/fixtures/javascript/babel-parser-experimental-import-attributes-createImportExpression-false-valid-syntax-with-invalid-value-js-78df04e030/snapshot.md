## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] {[32,33] name[34,38] :[38,39] string[40,46|41,45]="json" ,[46,47] name[48,52] :[52,53] true[54,58] ,[58,59] name[60,71] :[71,72] num[73,74] }[75,76] ;[76,77] end=78
```

## parses: tree

```
undefined
```

## parses: errors

```
error[54,58]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:54)
```
