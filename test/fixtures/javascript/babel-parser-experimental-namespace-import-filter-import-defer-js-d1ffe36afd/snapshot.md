## tokenizes: tokens

```
import[0,6] name[7,12] {[13,14] name[15,16] ,[16,17] name[18,19] }[20,21] name[22,24] name[25,27] name[28,32] string[33,36|34,35]="x" ;[36,37] end=38
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[7,12]:defer-import-requires-namespace error[22,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import defer' can only be used with namespace imports ('import defer * as identifierName from ...'). (1:7)
```
