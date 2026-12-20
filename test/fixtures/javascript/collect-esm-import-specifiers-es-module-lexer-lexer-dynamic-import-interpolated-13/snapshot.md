## tokenizes: tokens

```
import[0,6] ([6,7] `[7,8] template[8,9] ${[9,11] `[12,13] template[13,14] ${[14,16] regexp[17,22|18,20|21,22]=/x}/g }[23,24] template[24,24] `[24,25] }[26,27] template[27,28] `[28,29] )[29,30] end=30
```

## parses: tree

```
Program[0,30] sourceType="module"
  body: ExpressionStatement[0,30]
    expression: ImportExpression[0,30]
      source: TemplateLiteral[7,29]
        quasis[0]: TemplateElement[8,9] value={"raw":"a","cooked":"a"}
        quasis[1]: TemplateElement[27,28] value={"raw":"b","cooked":"b"} tail
        expressions: TemplateLiteral[12,25]
          quasis[0]: TemplateElement[13,14] value={"raw":"n","cooked":"n"}
          quasis[1]: TemplateElement[24,24] value={"raw":"","cooked":""} tail
          expressions: Literal[17,22] raw="/x}/g"
```

## prints {"mode":"beautify"}: code

```
import(`a${`n${/x}/g}`}b`);
```

## prints {"mode":"copy"}: code

```
import(`a${ `n${ /x}/g }` }b`)
```
