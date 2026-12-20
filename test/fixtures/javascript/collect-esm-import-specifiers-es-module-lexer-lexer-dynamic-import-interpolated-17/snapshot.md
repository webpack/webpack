## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] name[11,12] }[12,13] template[13,13] `[13,14] +/-[15,16] `[17,18] template[18,19] ${[19,21] name[21,22] }[22,23] template[23,23] `[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: ExpressionStatement[0,25]
    expression: ImportExpression[0,25]
      source: BinaryExpression[7,24] operator="+"
        left: TemplateLiteral[7,14]
          quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
          quasis[1]: TemplateElement[13,13] value={"raw":"","cooked":""} tail
          expressions: Identifier[11,12] name="x"
        right: TemplateLiteral[17,24]
          quasis[0]: TemplateElement[18,19] value={"raw":"b","cooked":"b"}
          quasis[1]: TemplateElement[23,23] value={"raw":"","cooked":""} tail
          expressions: Identifier[21,22] name="y"
```

## prints {"mode":"beautify"}: code

```
import(`a${x}` + `b${y}`);
```

## prints {"mode":"minify"}: code

```
import(`a${x}`+`b${y}`);
```

## prints {"mode":"copy"}: code

```
import(`a${x}` + `b${y}`)
```
