## tokenizes: tokens

```
var[0,3] name[4,8] =[9,10] name[11,14] .[14,15] privateId[15,20|16,20]="priv" ;[20,21] end=21
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,20]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#priv' must be declared in an enclosing class (1:15)
```
