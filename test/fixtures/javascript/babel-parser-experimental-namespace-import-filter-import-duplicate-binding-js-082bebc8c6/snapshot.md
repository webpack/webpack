## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] }[11,12] name[13,15] name[16,18] name[19,23] string[24,27|25,26]="x" ;[27,28] import[29,35] name[36,38] name[39,43] string[44,47|45,46]="y" ;[47,48] end=49
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
