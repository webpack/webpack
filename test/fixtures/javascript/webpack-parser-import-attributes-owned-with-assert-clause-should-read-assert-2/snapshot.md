## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,17|15,16]="x" name[18,29]="assert" {[30,31] name[32,36] :[36,37] string[38,44|39,43]="json" }[45,46] ;[46,47] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,29]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:18)
```
