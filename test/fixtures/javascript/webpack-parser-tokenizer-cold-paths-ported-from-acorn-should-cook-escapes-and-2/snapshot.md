## tokenizes: tokens

```
name[0,3] `[3,4] invalidTemplate[4,10] `[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: TaggedTemplateExpression[0,11]
      tag: Identifier[0,3] name="tag"
      quasi: TemplateLiteral[3,11]
        quasis: TemplateElement[4,10] value={"raw":"bad \\8","cooked":null} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
tag`bad \8`;
```
