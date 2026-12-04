## tokenizes: tokens

```
name[0,1] `[1,2] template[2,3] `[3,4] ;[4,5] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,5]
    expression: TaggedTemplateExpression[0,4]
      tag: Identifier[0,1] name="t"
      quasi: TemplateLiteral[1,4]
        quasis: TemplateElement[2,3] value={"raw":"a","cooked":"a"} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
t`a`;
```
