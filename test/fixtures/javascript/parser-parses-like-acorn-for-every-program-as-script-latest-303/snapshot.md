## tokenizes: tokens

```
name[0,1] =[2,3] this[4,8] .[8,9] privateId[9,11|10,11]="a" ;[11,12] end=12
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,11]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#a' must be declared in an enclosing class (1:9)
```
