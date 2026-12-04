## tokenizes: tokens

```
export[0,6] name[7,10] ,[10,11] {[12,13] name[14,17] }[18,19] name[20,24] string[25,30|26,29]="bar" ;[30,31] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,10]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
