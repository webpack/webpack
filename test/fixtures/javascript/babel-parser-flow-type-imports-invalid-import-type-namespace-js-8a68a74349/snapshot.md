## tokenizes: tokens

```
import[0,6] name[7,11] *[12,13] name[14,16] name[17,26] name[27,31] string[32,37|33,36]="bar" ;[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
