## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,18] string[19,22|20,21]="a" name[23,25] name[26,27] }[28,29] name[30,34] string[35,38|36,37]="m" ;[38,39] end=40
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
