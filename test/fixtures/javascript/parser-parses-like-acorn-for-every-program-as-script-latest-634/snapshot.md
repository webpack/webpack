## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,15] `[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: TaggedTemplateExpression[4,16]
        tag: Identifier[4,7] name="tag"
        quasi: TemplateLiteral[7,16]
          quasis: TemplateElement[8,15] value={"raw":"\\u{\n$x","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = tag`\u{
$x`;
```

## prints {"mode":"minify"}: code

```
x=tag`\u{
$x`;
```

## prints {"mode":"copy"}: code

```
"x = tag`\\u{\r\n$x`;"
```
