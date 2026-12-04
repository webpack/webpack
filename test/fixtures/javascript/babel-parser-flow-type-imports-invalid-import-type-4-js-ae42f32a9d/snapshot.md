## tokenizes: tokens

```
import[0,6] typeof[7,13] *[14,15] name[16,18] name[19,25] name[26,30] string[31,36|32,35]="foo" ;[36,37] end=38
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
