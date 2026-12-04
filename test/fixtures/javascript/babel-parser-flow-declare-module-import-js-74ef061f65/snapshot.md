## tokenizes: tokens

```
name[0,7] name[8,14] string[15,18|16,17]="M" {[19,20] import[23,29] name[30,34] name[35,36] name[37,41] string[42,46|43,45]="TM" ;[46,47] import[50,56] typeof[57,63] name[64,65] name[66,70] string[71,75|72,74]="UM" ;[75,76] }[77,78] end=79
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
