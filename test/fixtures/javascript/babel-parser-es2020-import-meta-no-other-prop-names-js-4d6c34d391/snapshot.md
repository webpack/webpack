## tokenizes: tokens

```
import[0,6] .[6,7] name[7,14] ;[14,15] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: MetaProperty[0,14]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,14] name="notMeta"
```

## parses: errors

```
warning[7,14]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:7)
```
