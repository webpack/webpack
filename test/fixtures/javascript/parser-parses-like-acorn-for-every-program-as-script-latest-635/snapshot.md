## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,14] `[14,15] ;[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body: ExpressionStatement[0,16]
    expression: AssignmentExpression[0,15] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,15]
        tag: Identifier[4,7] name="tag"
        quasi: TemplateLiteral[7,15]
          quasis: TemplateElement[8,14] value={"raw":"\\1\n\n\n","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = tag`\1


`;
```

## prints {"mode":"minify"}: code

```
x=tag`\1


`;
```

## prints {"mode":"copy"}: code

```
"x = tag`\\1\n\r\n\r`;"
```
