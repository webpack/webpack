## tokenizes: tokens

```
import[0,6] {[7,8] default[9,16] }[17,18] name[19,23] string[24,27|25,26]="a" ;[27,28] end=28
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
