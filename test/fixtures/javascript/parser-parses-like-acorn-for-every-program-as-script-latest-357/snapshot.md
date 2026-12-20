## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] name[7,8] }[8,9] template[9,9] ${[9,11] `[11,12] template[12,12] ${[12,14] name[14,15] }[15,16] template[16,16] `[16,17] }[17,18] template[18,18] `[18,19] end=19
```

## parses: tree

```
Program[0,19] sourceType="module"
  body: ExpressionStatement[0,19]
    expression: AssignmentExpression[0,19] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,19]
        quasis[0]: TemplateElement[5,5] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[9,9] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[18,18] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[7,8] name="a"
        expressions[1]: TemplateLiteral[11,17]
          quasis[0]: TemplateElement[12,12] value={"raw":"","cooked":""}
          quasis[1]: TemplateElement[16,16] value={"raw":"","cooked":""} tail
          expressions: Identifier[14,15] name="b"
```

## prints {"mode":"beautify"}: code

```
x = `${a}${`${b}`}`;
```

## prints {"mode":"minify"}: code

```
x=`${a}${`${b}`}`;
```

## prints {"mode":"copy"}: code

```
x = `${a}${`${b}`}`
```
