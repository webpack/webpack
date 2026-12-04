## tokenizes: tokens

```
name[0,3] `[3,4] invalidTemplate[4,20] `[20,21] ;[21,22] end=22
```

## parses: tree

```
Program[0,22] sourceType="module"
  body: ExpressionStatement[0,22]
    expression: TaggedTemplateExpression[0,21]
      tag: Identifier[0,3] name="tag"
      quasi: TemplateLiteral[3,21]
        quasis: TemplateElement[4,20] value={"raw":"abc\\u{1000_0000}","cooked":null} tail
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
tag`abc\u{1000_0000}`;
```
