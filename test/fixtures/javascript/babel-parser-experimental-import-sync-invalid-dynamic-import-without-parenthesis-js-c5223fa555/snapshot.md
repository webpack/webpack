## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] [[12,13] string[13,16|14,15]="x" )[16,17] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[7,11]:unsupported-meta-property error[16,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:7)
```
