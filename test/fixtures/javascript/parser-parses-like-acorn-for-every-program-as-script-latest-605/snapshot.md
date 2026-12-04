## tokenizes: tokens

```
import[0,6] .[6,7] name[7,16]="meta" ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: MetaProperty[0,16]
      meta: Identifier[0,6] name="import"
      property: Identifier[7,16] name="meta"
```

## parses: errors

```
warning[0,6]:unsupported-meta-property
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import.meta' must not contain escaped characters (1:0)
```
