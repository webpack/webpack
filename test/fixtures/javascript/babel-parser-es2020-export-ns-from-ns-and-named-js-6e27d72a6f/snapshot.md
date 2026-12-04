## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,15] ,[15,16] {[17,18] name[19,22] }[23,24] name[25,29] string[30,35|31,34]="bar" ;[35,36] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
