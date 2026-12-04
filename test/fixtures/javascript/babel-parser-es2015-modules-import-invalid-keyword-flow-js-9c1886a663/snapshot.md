## tokenizes: tokens

```
import[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,29|25,28]="foo" ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,16]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'default' (1:9)
```
