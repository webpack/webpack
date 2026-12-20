## tokenizes: tokens

```
name[0,1] =[2,3] `[4,5] template[5,5] ${[5,7] name[7,8] }[8,9] template[9,9] ${[9,11] name[11,12] }[12,13] template[13,13] `[13,14] end=14
```

## parses: tree

```
Program[0,14] sourceType="module"
  body: ExpressionStatement[0,14]
    expression: AssignmentExpression[0,14] operator="="
      left: Identifier[0,1] name="x"
      right: TemplateLiteral[4,14]
        quasis[0]: TemplateElement[5,5] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[9,9] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[13,13] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[7,8] name="a"
        expressions[1]: Identifier[11,12] name="b"
```

## prints {"mode":"beautify"}: code

```
x = `${a}${b}`;
```

## prints {"mode":"minify"}: code

```
x=`${a}${b}`;
```

## prints {"mode":"copy"}: code

```
x = `${a}${b}`
```
