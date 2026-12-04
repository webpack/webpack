## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] name[14,16] debugger[17,25] }[26,27] name[28,32] string[33,38|34,37]="foo" ;[38,39] end=40
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,25]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'debugger' (1:17)
```
