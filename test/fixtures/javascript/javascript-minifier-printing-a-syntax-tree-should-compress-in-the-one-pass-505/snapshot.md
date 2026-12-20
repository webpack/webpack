## tokenizes: tokens

```
([0,1] num[1,2] ,[2,3] name[3,6] )[6,7] `[7,8] template[8,8] `[8,9] end=9
```

## parses: tree

```
Program[0,9] sourceType="module"
  body: ExpressionStatement[0,9]
    expression: TaggedTemplateExpression[0,9]
      tag: SequenceExpression[1,6]
        expressions[0]: Literal[1,2] value=0 raw="0"
        expressions[1]: Identifier[3,6] name="foo"
      quasi: TemplateLiteral[7,9]
        quasis: TemplateElement[8,8] value={"raw":"","cooked":""} tail
```

## prints {"mode":"beautify"}: code

```
(0, foo)``;
```

## prints {"mode":"minify"}: code

```
(0,foo)``;
```

## prints {"mode":"minify","compress":false,"mangle":false}: code

```
(0,foo)``;
```

## prints {"mode":"copy"}: code

```
(0,foo)``
```
