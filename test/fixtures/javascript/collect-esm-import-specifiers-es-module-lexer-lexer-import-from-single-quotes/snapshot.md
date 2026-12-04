## tokenizes: tokens

```
import[9,15] {[16,17] name[18,22] name[23,25] string[26,43|27,42]="b} from \"wrong\"" }[44,45] name[46,50] string[51,57|52,56]="mod0" ;[57,58] end=58
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,43]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:25)
```
