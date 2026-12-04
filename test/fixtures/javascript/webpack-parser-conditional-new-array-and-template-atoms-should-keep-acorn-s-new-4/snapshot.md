## tokenizes: tokens

```
name[0,3] `[3,4] invalidTemplate[4,15] `[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: TaggedTemplateExpression[0,16]
      tag: Identifier[0,3] name="tag"
      quasi: TemplateLiteral[3,16]
        quasis: TemplateElement[4,15] value={"raw":"ok \\unicode","cooked":null} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
tag`ok \unicode`;
```
