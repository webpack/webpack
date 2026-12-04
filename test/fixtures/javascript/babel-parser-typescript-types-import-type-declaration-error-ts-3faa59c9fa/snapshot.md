## tokenizes: tokens

```
import[0,6] name[7,11] name[12,22] ,[22,23] {[24,25] name[26,29] ,[29,30] name[31,34] }[35,36] name[37,41] string[42,50|43,49]="module" ;[50,51] end=51
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
