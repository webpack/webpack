## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,6] ${[6,8] name[8,9] }[9,10] template[10,11] `[11,12] ;[12,13] name[14,15] =[16,17] name[18,21] `[21,22] invalidTemplate[22,24] `[24,25] ;[25,26] end=26
```

## parses: tree

```
Program[0,26] sourceType="module"
  body[0]: ExpressionStatement[0,13]
    expression: AssignmentExpression[0,12] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,12]
        quasis[0]: TemplateElement[5,6] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[10,11] value={"raw":"c","cooked":"c"} tail
        expressions: Identifier[8,9] name="b"
  body[1]: ExpressionStatement[14,26]
    expression: AssignmentExpression[14,25] operator="="
      left: Identifier[14,15] name="y"
      right: TaggedTemplateExpression[18,25]
        tag: Identifier[18,21] name="tag"
        quasi: TemplateLiteral[21,25]
          quasis: TemplateElement[22,24] value={"raw":"\\u","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = `a${b}c`;
y = tag`\u`;
```

## prints {"mode":"minify"}: code

```
x=`a${b}c`;y=tag`\u`;
```

## prints {"mode":"copy"}: code

```
x = `a${b}c`; y = tag`\u`;
```
