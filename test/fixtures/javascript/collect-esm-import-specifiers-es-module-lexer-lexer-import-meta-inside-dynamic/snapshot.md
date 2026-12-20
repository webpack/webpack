## tokenizes: tokens

```
import[0,6] ([6,7] import[7,13] .[13,14] name[14,18] .[18,19] name[19,22] )[22,23] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: ExpressionStatement[0,23]
    expression: ImportExpression[0,23]
      source: MemberExpression[7,22]
        object: MetaProperty[7,18]
          meta: Identifier[7,13] name="import"
          property: Identifier[14,18] name="meta"
        property: Identifier[19,22] name="url"
```

## prints {"mode":"beautify"}: code

```
import(import.meta.url);
```

## prints {"mode":"copy"}: code

```
import(import.meta.url)
```
