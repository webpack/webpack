## tokenizes: tokens

```
import[0,6] .[6,7] name[7,13] [[14,15] string[15,18|16,17]="x" )[18,19] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,6]:unexpected-token error[18,19]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import.source' can only be used in a dynamic import. (1:0)
```
