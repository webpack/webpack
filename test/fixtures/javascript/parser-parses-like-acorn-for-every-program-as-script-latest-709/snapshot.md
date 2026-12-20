## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,12] `[12,13] ;[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,13] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,13]
        tag: Identifier[4,7] name="tag"
        quasi: TemplateLiteral[7,13]
          quasis: TemplateElement[8,12] value={"raw":"\\1\\2","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = tag`\1\2`;
```

## prints {"mode":"minify"}: code

```
x=tag`\1\2`;
```
