## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] name[11,12] }[12,13] template[13,13] ${[13,15] import[16,22] ([22,23] `[23,24] template[24,25] `[25,26] )[26,27] }[28,29] template[29,29] ${[29,31] name[31,32] }[32,33] template[33,33] `[33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: ExpressionStatement[0,35]
    expression: ImportExpression[0,35]
      source: TemplateLiteral[7,34]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[13,13] value={"raw":"","cooked":""}
        quasis[2]: TemplateElement[29,29] value={"raw":"","cooked":""}
        quasis[3]: TemplateElement[33,33] value={"raw":"","cooked":""} tail
        expressions[0]: Identifier[11,12] name="x"
        expressions[1]: ImportExpression[16,27]
          source: TemplateLiteral[23,26]
            quasis: TemplateElement[24,25] value={"raw":"y","cooked":"y"} tail
        expressions[2]: Identifier[31,32] name="w"
```

## prints {"mode":"beautify"}: code

```
import(`a${x}${import(`y`)}${w}`);
```

## prints {"mode":"copy"}: code

```
import(`a${x}${ import(`y`) }${w}`)
```
