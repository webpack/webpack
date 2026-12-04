## tokenizes: tokens

```
import[0,6] .[6,7] name[7,10] end=10
```

## parses: tree

```
Program[0,10] sourceType="module"
  body: ExpressionStatement[0,10]
    expression: MetaProperty[0,10]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,10] name="foo"
```

## parses: errors

```
warning[7,10]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The only valid meta property for import is 'import.meta' (1:7)
```
