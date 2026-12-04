## tokenizes: tokens

```
import[0,6] name[7,15] ,[15,16] *[17,18] name[19,21] %[22,23] %[23,24] name[24,28] %[28,29] %[29,30] name[31,35] string[36,42|37,41]="file" ;[42,43] end=44
```

## parses: tree

```
undefined
```

## parses: errors

```
error[22,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:22)
```
