## tokenizes: tokens

```
import[0,6] name[7,15] ,[15,16] {[17,18] %[19,20] %[20,21] name[21,26] %[26,27] %[27,28] }[29,30] name[31,35] string[36,42|37,41]="file" ;[42,43] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[19,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:19)
```
