## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] error[15,16]:unterminated-reg-exp end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unterminated-reg-exp
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated regular expression (1:15)
```
