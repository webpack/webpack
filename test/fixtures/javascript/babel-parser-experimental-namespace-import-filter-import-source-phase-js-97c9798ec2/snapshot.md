## tokenizes: tokens

```
import[0,6] name[7,13] {[14,15] name[16,17] }[18,19] name[20,22] name[23,25] name[26,30] string[31,34|32,33]="x" ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[7,13]:source-phase-import-requires-default error[20,22]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import source' can only be used with direct identifier specifier imports. (1:7)
```
