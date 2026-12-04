## tokenizes: tokens

```
name[0,1] =[2,3] name[4,5] .[5,6] privateId[6,8|7,8]="b" ;[8,9] end=9
```

## parses: tree

```
undefined
```

## parses: errors

```
error[6,8]:invalid-private-field-resolution
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Private field '#b' must be declared in an enclosing class (1:6)
```
