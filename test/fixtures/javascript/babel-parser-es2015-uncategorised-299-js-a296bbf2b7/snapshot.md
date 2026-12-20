## tokenizes: tokens

```
name[0,6] ([6,7] `[7,8] template[8,8] ${[8,10] name[10,11] }[11,12] template[12,15] ${[15,17] name[17,18] }[18,19] template[19,22] ${[22,24] name[24,25] +/-[26,27] name[28,29] }[29,30] template[30,30] `[30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: CallExpression[0,32]
      callee: Identifier[0,6] name="doSmth"
      arguments: TemplateLiteral[7,31]
        quasis[0]: TemplateElement[8,8] value={"raw":"","cooked":""}
        quasis[1]: TemplateElement[12,15] value={"raw":" + ","cooked":" + "}
        quasis[2]: TemplateElement[19,22] value={"raw":" = ","cooked":" = "}
        quasis[3]: TemplateElement[30,30] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[10,11] name="x"
        expressions[1]: Identifier[17,18] name="y"
        expressions[2]: BinaryExpression[24,29] operator="+"
          left: Identifier[24,25] name="x"
          right: Identifier[28,29] name="y"
```

## prints {"mode":"beautify"}: code

```
doSmth(`${x} + ${y} = ${x + y}`);
```

## prints {"mode":"minify"}: code

```
doSmth(`${x} + ${y} = ${x+y}`);
```

## prints {"mode":"copy"}: code

```
doSmth(`${x} + ${y} = ${x + y}`)
```
