## tokenizes: tokens

```
name[0,3] `[3,4] template[4,6] `[6,7] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,7]
    expression: TaggedTemplateExpression[0,7]
      tag: Identifier[0,3] name="raw"
      quasi: TemplateLiteral[3,7]
        quasis: TemplateElement[4,6] value={"raw":"42","cooked":"42"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
raw`42`;
```
