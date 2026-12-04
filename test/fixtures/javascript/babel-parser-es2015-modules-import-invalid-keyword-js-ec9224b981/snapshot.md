## tokenizes: tokens

```
import[0,6] {[7,8] debugger[9,17] }[18,19] name[20,24] string[25,30|26,29]="foo" ;[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,17]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'debugger' (1:9)
```
