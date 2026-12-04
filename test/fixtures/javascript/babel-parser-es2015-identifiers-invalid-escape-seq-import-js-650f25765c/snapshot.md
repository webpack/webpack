## tokenizes: tokens

```
var[0,3] import[4,40]="import" error[4,40]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,40]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'import' (1:4)
```
