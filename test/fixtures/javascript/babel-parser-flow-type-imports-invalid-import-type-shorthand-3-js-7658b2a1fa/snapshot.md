## tokenizes: tokens

```
import[0,6] {[7,8] typeof[9,15] name[16,22] }[23,24] name[25,29] string[30,35|31,34]="foo" ;[35,36] end=37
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
