## tokenizes: tokens

```
import[0,6] name[7,10] ,[10,11] {[12,13] name[14,17] :[17,18] {[19,20] name[21,22] }[23,24] }[25,26] name[27,31] string[32,43|33,42]="my-module" ;[43,44] end=45
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
