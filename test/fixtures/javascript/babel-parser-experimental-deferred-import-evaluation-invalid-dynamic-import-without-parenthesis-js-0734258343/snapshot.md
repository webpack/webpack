## tokenizes: tokens

```
import[0,6] .[6,7] name[7,12] [[13,14] string[14,17|15,16]="x" )[17,18] end=19
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,6]:unexpected-token error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import.defer' can only be used in a dynamic import. (1:0)
```
