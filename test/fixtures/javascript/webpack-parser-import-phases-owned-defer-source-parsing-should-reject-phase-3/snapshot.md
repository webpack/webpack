## tokenizes: tokens

```
import[0,6] name[7,12] ,[12,13] name[14,15] name[16,20] string[21,24|22,23]="x" ;[24,25] end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,15]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```

## parses {"options":{"sourceType":"module","importPhases":true}}: estree

```
throws: Unexpected token (1:14)
```
