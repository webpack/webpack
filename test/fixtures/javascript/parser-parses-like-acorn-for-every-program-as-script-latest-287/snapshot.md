## tokenizes: tokens

```
delete[0,6] this[7,11] .[11,12] privateId[12,14|13,14]="a" ;[14,15] end=15
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,14]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#a' must be declared in an enclosing class (1:12)
```
