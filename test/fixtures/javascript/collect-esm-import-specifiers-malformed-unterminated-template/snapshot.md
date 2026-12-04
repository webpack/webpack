## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] `[14,15] error[15,16]:unterminated-template end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unterminated-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated template (1:15)
```
