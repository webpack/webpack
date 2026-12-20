## tokenizes: tokens

```
name[0,8] `[8,9] template[9,16] `[16,17] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: TaggedTemplateExpression[0,17]
      tag: Identifier[0,8] name="markdown"
      quasi: TemplateLiteral[8,17]
        quasis: TemplateElement[9,16] value={"raw":"# hello","cooked":"# hello"} tail
```

## prints {"mode":"beautify"}: code

```
markdown`# hello`;
```

## prints {"mode":"copy"}: code

```
markdown`# hello`

```
