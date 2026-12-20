## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,6] ${[6,8] name[8,9] }[9,10] template[10,11] ${[11,13] `[13,14] template[14,15] ${[15,17] name[17,18] }[18,19] template[19,20] `[20,21] }[21,22] template[22,23] `[23,24] ;[24,25] name[26,27] =[28,29] name[30,33] `[33,34] template[34,35] ${[35,37] name[37,38] }[38,39] template[39,48]="😀" `[48,49] ;[49,50] name[51,52] =[53,54] name[55,58] `[58,59] invalidTemplate[59,67] `[67,68] ;[68,69] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body[0]: ExpressionStatement[0,25]
    expression: AssignmentExpression[0,24] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,24]
        quasis[0]: TemplateElement[5,6] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[10,11] value={"raw":"c","cooked":"c"}
        quasis[2]: TemplateElement[22,23] value={"raw":"g","cooked":"g"} tail
        expressions[0]: Identifier[8,9] name="b"
        expressions[1]: TemplateLiteral[13,21]
          quasis[0]: TemplateElement[14,15] value={"raw":"d","cooked":"d"}
          quasis[1]: TemplateElement[19,20] value={"raw":"f","cooked":"f"} tail
          expressions: Identifier[17,18] name="e"
  body[1]: ExpressionStatement[26,50]
    expression: AssignmentExpression[26,49] operator="="
      left: Identifier[26,27] name="x"
      right: TaggedTemplateExpression[30,49]
        tag: Identifier[30,33] name="tag"
        quasi: TemplateLiteral[33,49]
          quasis[0]: TemplateElement[34,35] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[39,48] value={"raw":"\\u{1F600}","cooked":"😀"} tail
          expressions: Identifier[37,38] name="b"
  body[2]: ExpressionStatement[51,69]
    expression: AssignmentExpression[51,68] operator="="
      left: Identifier[51,52] name="x"
      right: TaggedTemplateExpression[55,68]
        tag: Identifier[55,58] name="tag"
        quasi: TemplateLiteral[58,68]
          quasis: TemplateElement[59,67] value={"raw":"\\unicode","cooked":null} tail
```

## prints {"mode":"beautify"}: code

```
x = `a${b}c${`d${e}f`}g`;
x = tag`a${b}\u{1F600}`;
x = tag`\unicode`;
```

## prints {"mode":"minify"}: code

```
x=`a${b}c${`d${e}f`}g`;x=tag`a${b}\u{1F600}`;x=tag`\unicode`;
```

## prints {"mode":"copy"}: code

```
x = `a${b}c${`d${e}f`}g`; x = tag`a${b}\u{1F600}`; x = tag`\unicode`;
```
