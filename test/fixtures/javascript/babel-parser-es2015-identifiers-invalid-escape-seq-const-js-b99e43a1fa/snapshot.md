## tokenizes: tokens

```
var[0,3] const[4,14]="const" error[4,14]:invalid-escaped-reserved-word end=4
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,14]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'const' (1:4)
```
