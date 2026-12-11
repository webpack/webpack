## tokenizes: tokens

```
comment[0,44|2,44|0,2]// delete[46,52] name[53,56] ?.[56,58] privateId[58,60|59,60]="x" .[60,61] name[61,62] end=63
```

## parses: tree

```
undefined
```

## parses: errors

```
error[58,60]:invalid-private-field-resolution
```

## prints {"mode":"beautify"}: code

```
throws: Private field '#x' must be declared in an enclosing class (3:12)
```
