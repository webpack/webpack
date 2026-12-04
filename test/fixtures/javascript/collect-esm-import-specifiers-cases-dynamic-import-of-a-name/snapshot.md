## tokenizes: tokens

```
import[0,6] ([6,7] name[7,11] )[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: ImportExpression[0,12]
      source: Identifier[7,11] name="name"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
import(name);
```
