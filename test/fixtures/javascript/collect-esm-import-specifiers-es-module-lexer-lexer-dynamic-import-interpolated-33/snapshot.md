## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] import[12,18] ([18,19] `[19,20] template[20,21] ${[21,23] name[23,24] }[24,25] template[25,25] `[25,26] )[26,27] }[28,29] template[29,30] `[30,31] )[31,32] end=32
```

## parses: tree

```
Program[0,32] sourceType="module"
  body: ExpressionStatement[0,32]
    expression: ImportExpression[0,32]
      source: TemplateLiteral[7,31]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[29,30] value={"raw":"c","cooked":"c"} tail
        expressions: ImportExpression[12,27]
          source: TemplateLiteral[19,26]
            quasis[0]: TemplateElement[20,21] value={"raw":"b","cooked":"b"}
            quasis[1]: TemplateElement[25,25] value={"raw":"","cooked":""} tail
            expressions: Identifier[23,24] name="y"
```

## prints {"mode":"beautify"}: code

```
import(`a${import(`b${y}`)}c`);
```

## prints {"mode":"copy"}: code

```
import(`a${ import(`b${y}`) }c`)
```
