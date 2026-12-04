## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] name[38,42] name[43,46] =[47,48] name[49,55] ;[55,56] }[57,58] end=59
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
