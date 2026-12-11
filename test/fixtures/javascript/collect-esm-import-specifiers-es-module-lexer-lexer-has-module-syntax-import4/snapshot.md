## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] .[11,12] name[12,15] end=15
```

## parses: tree

```
Program[0,15] sourceType="module"
  body: ExpressionStatement[0,15]
    expression: MemberExpression[0,15]
      object: MetaProperty[0,11]
        meta: Identifier[0,6] name="import"
        property: Identifier[7,11] name="meta"
      property: Identifier[12,15] name="url"
```

## prints {"mode":"beautify"}: code

```
import.meta.url;
```

## prints {"mode":"copy"}: code

```
import.meta.url
```
