## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,10] `[10,11] end=11
```

## parses: tree

```
Program[0,11] sourceType="module"
  body: ExpressionStatement[0,11]
    expression: AssignmentExpression[0,11] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,11]
        tag: Identifier[4,7] name="tag"
        quasi: TemplateLiteral[7,11]
          quasis: TemplateElement[8,10] value={"raw":"\\1","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = tag`\1`;
```

## prints {"mode":"minify"}: code

```
x=tag`\1`;
```

## prints {"mode":"copy"}: code

```
x = tag`\1`
```
