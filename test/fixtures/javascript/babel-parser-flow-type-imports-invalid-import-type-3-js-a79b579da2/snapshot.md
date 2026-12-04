## tokenizes: tokens

```
import[0,6] typeof[7,13] name[14,20] name[21,25] string[26,31|27,30]="foo" ;[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
