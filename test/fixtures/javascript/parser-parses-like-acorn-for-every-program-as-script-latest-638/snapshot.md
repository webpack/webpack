## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,11] `[11,12] ;[12,13] end=13
```

## parses: tree

```
Program[0,13] sourceType="module"
  body: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,12]
        tag: Identifier[4,7] name="tag"
        quasi: TemplateLiteral[7,12]
          quasis: TemplateElement[8,11] value={"raw":"\\1$","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = tag`\1$`;
```

## prints {"mode":"minify"}: code

```
x=tag`\1$`;
```
