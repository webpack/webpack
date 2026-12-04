## tokenizes: tokens

```
var[0,3] name[4,5] =[6,7] {[8,9] break[12,22]="break" error[12,22]:invalid-escaped-reserved-word end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,22]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'break' (2:2)
```
