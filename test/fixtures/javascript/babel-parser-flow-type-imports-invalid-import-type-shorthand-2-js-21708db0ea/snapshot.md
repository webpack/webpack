## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[13,17] name[18,19] }[19,20] name[21,25] string[26,31|27,30]="foo" ;[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
