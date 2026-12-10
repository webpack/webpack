## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,6] ${[6,8] name[8,9] }[9,10] template[10,11] ${[11,13] name[13,14] }[14,15] template[15,15] `[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,16]
        quasis[0]: TemplateElement[5,6] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[10,11] value={"raw":"c","cooked":"c"}
        quasis[2]: TemplateElement[15,15] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[8,9] name="b"
        expressions[1]: Identifier[13,14] name="d"
```

## prints {"mode":"beautify"}: code

```
x = `a${b}c${d}`;
```

## prints {"mode":"minify"}: code

```
x=`a${b}c${d}`;
```
