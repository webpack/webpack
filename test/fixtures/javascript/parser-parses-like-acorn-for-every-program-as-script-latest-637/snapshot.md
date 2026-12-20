## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,10] ${[10,12] name[12,13] }[13,14] invalidTemplate[14,16] `[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: AssignmentExpression[0,17] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,17]
        tag: Identifier[4,7] name="tag"
        quasi: TemplateLiteral[7,17]
          quasis[0]: TemplateElement[8,10] value={"raw":"\\1","cooked":null}
          quasis[1]: TemplateElement[14,16] value={"raw":"\\2","cooked":null} tail
          expressions: Identifier[12,13] name="a"
```

## prints {"mode":"beautify"}: code

```
x = tag`\1${a}\2`;
```

## prints {"mode":"minify"}: code

```
x=tag`\1${a}\2`;
```
