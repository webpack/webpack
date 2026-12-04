## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] name[14,16] string[17,20|18,19]="a" }[21,22] name[23,27] string[28,31|29,30]="m" ;[31,32] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,20]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
