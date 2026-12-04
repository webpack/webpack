## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] const[14,19] name[20,21] =[22,23] error[24,26]:unterminated-string end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,26]:unterminated-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated string constant (1:24)
```
