## tokenizes: tokens

```
export[0,6] name[7,12] comment[13,20|15,18|13,15]/* {[21,22] name[23,24] }[25,26] name[27,31] string[32,35|33,34]="x" ;[35,36] end=37
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
