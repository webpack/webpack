## tokenizes: tokens

```
import[0,6] name[7,10] ,[10,11] name[12,16] string[17,22|18,21]="bar" ;[22,23] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
