## tokenizes: tokens

```
import[0,6] {[7,8] typeof[9,15] }[16,17] name[18,22] string[23,28|24,27]="foo" ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,15]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'typeof' (1:9)
```
