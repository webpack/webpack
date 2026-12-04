## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] error[14,16]:unterminated-comment end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,14]:unterminated-comment
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated comment (1:14)
```
